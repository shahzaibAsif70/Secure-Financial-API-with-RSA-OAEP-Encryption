import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "n3plcpnl0079.prod.ams3.secureserver.net",
  port: 465,
  secure: true,
  auth: {
    user: "donotreply@marillionex.com",
    pass: "ro9MP8(K~w,m",
  },
});

export const SendVerificationCodeMail = async (email: string, otp: string) => {
  try {
    const result = await transporter.sendMail({
      from: "'Marillion Exchange' <donotreply@marillionex.com>",
      to: email,
      subject: `Your code is ${otp}`,
      html: `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Password Reset Email</title>
        </head>
      
        <body>
          <div class="contentBox">
            <h1 class="logo">Marillion Exchange</h1>
            <hr />
            <h1>Forgot your password</h1>
            <span>Use the following code to update your account password</span>
            <h2>${otp}</h2>
            <p>Use the code above to authenticate the password reset request</p>
            <p>
              If you did not make this request
              <a href="mailto:support@marillionex.com">contact support</a>
            </p>
          </div>
        </body>
        <style>
          body {
            margin: 0pt;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
              Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue",
              sans-serif;
            text-align: center;
            background-color: rgb(232, 232, 232);
            display: flex;
            justify-content: center;
            padding: 20px;
          }
      
          h1 {
            color: rgb(190, 0, 190);
            opacity: 0.8;
            text-align: center;
            font-size: larg;
          }
      
          h2 {
            color: rgb(52, 52, 52);
            font-weight: bolder;
            font-size: 4vh;
          }
      
          .logo {
            font-size: 2vh;
            font-weight: 600;
            width: 100%;
            color: rgb(181, 86, 34);
          }
      
          .contentBox {
            background-color: white;
            padding: 20px;
            padding-left: 40px;
            padding-right: 40px;
            border-radius: 10pt;
          }
        </style>
      </html>
      
      `,
    });
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
