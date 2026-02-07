import { Resend } from "resend";

import fs from 'fs';
import path from 'path';

const resend=new Resend(process.env.RESEND_API_KEY);

const sendEmail = async (
    to: string,
    subject: string,
    templateName: string,
    variables: Record<string, string>
) => {
    //Read template
    let html =fs.readFileSync(
        path.join(__dirname,'templates',templateName),
        'utf-8'
    );

    //replace varibles
    Object.entries(variables).forEach(([key, value]) => {
    html = html.replace(new RegExp(`{{${key}}}`, 'g'), value);
  });

   await resend.emails.send({
    from: 'Muskan <muskan@email.com>',
    to,
    subject,
    html,
  });
}

export default sendEmail;