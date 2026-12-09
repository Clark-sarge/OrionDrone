import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Resend } from "resend";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const quoteRequestSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  company: z.string().optional(),
  serviceType: z.string().min(1, "Service type is required"),
  projectDate: z.string().optional(),
  location: z.string().min(1, "Project location is required"),
  message: z.string().optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/quotes", async (req, res) => {
    try {
      const quoteData = quoteRequestSchema.parse(req.body);
      
      // Save quote request to database
      const savedQuote = await storage.createQuoteRequest(quoteData);
      
      const serviceTypeMap: Record<string, string> = {
        'real-estate': 'Real Estate Photography',
        'construction': 'Construction Documentation',
        'commercial': 'Commercial Properties',
        'inspection-support': 'Inspection / Engineering Visual Documentation',
        'custom': 'Custom Project'
      };
      
      const serviceTypeName = serviceTypeMap[quoteData.serviceType] || quoteData.serviceType;
      
      // Send emails with best-effort approach; DB save already succeeded
      let ownerEmailSuccess = false;
      let customerEmailSuccess = false;
      let emailError = null;
      let ownerEmailId = undefined;
      
      try {
        const ownerEmail = await resend.emails.send({
          from: 'Orion Aerial Media <onboarding@resend.dev>',
          to: 'orionaerial22@gmail.com',
          subject: `New Quote Request - ${serviceTypeName}`,
          html: `
            <h2>New Quote Request from Your Website</h2>
            <p><strong>Service Type:</strong> ${serviceTypeName}</p>
            <hr />
            <p><strong>Name:</strong> ${quoteData.name}</p>
            <p><strong>Email:</strong> ${quoteData.email}</p>
            ${quoteData.phone ? `<p><strong>Phone:</strong> ${quoteData.phone}</p>` : ''}
            ${quoteData.company ? `<p><strong>Company:</strong> ${quoteData.company}</p>` : ''}
            <p><strong>Location:</strong> ${quoteData.location}</p>
            ${quoteData.projectDate ? `<p><strong>Preferred Date:</strong> ${quoteData.projectDate}</p>` : ''}
            ${quoteData.message ? `<p><strong>Message:</strong><br/>${quoteData.message}</p>` : ''}
            <hr />
            <p><em>Respond to this customer at: ${quoteData.email}</em></p>
          `,
        });
        if (ownerEmail.error) {
          emailError = ownerEmail.error;
          ownerEmailSuccess = false;
        } else {
          ownerEmailId = ownerEmail.data?.id;
          ownerEmailSuccess = true;
        }
      } catch (error) {
        console.error('Owner email send exception:', error);
        emailError = error;
        ownerEmailSuccess = false;
      }
      
      try {
        const customerEmail = await resend.emails.send({
          from: 'Orion Aerial Media <onboarding@resend.dev>',
          to: quoteData.email,
          subject: 'Quote Request Received - Orion Aerial Media',
          html: `
            <h2>Thank You for Your Quote Request!</h2>
            <p>Hi ${quoteData.name},</p>
            <p>We've received your quote request for <strong>${serviceTypeName}</strong> and will get back to you within one business day.</p>
            <h3>Your Request Details:</h3>
            <ul>
              <li><strong>Service:</strong> ${serviceTypeName}</li>
              <li><strong>Location:</strong> ${quoteData.location}</li>
              ${quoteData.projectDate ? `<li><strong>Preferred Date:</strong> ${quoteData.projectDate}</li>` : ''}
            </ul>
            <p>If you have any urgent questions, feel free to call us at <strong>570-441-9444</strong>.</p>
            <br />
            <p>Best regards,<br />
            <strong>Orion Aerial Media</strong><br />
            Williamsport, PA & nearby<br />
            570-441-9444<br />
            orionaerial22@gmail.com</p>
          `,
        });
        if (customerEmail.error) {
          if (!emailError) {
            emailError = customerEmail.error;
          }
          customerEmailSuccess = false;
        } else {
          customerEmailSuccess = true;
        }
      } catch (error) {
        console.error('Customer email send exception:', error);
        if (!emailError) {
          emailError = error;
        }
        customerEmailSuccess = false;
      }
      
      const emailSuccess = ownerEmailSuccess && customerEmailSuccess;
      
      if (!emailSuccess) {
        console.error('Email delivery warning:', emailError);
      }
      
      res.status(emailSuccess ? 200 : 202).json({ 
        success: true, 
        message: emailSuccess 
          ? 'Quote request sent successfully'
          : 'Quote request saved successfully. Email notifications pending.',
        quoteId: savedQuote.id,
        emailId: ownerEmailId,
        emailWarning: emailSuccess ? undefined : 'Email notifications could not be delivered. We will contact you shortly.'
      });
      
    } catch (error) {
      console.error('Quote request error:', error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: 'Invalid request data', 
          details: error.errors 
        });
      }
      
      res.status(500).json({ 
        error: 'Failed to process quote request' 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
