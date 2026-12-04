exports.signUpTemplate =  (fullName,otp,otpExpiresAt)=> {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify your account</title>
</head>
<body style="margin:0; padding:0; background-color:#f5f8fc;">

  <div style="display:none; max-height:0; overflow:hidden; font-size:1px; color:#f5f8fc;">
    Welcome aboard! Use code ${otp} to verify your account. It expires at ${otpExpiresAt} (WAT).
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f5f8fc">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px; border-radius:16px; overflow:hidden; border:1px solid #e3ecf7; background-color:#ffffff;">

          <tr>
            <td bgcolor="#eaf4fe" align="center" style="padding:28px 32px; border-bottom:3px solid #8ec5f5;">
              <span style="font-family:Arial, Helvetica, sans-serif; font-size:22px; font-weight:bold; color:#1f5c99;">Facebook Clone</span>
            </td>
          </tr>

          <tr>
            <td bgcolor="#ffffff" style="padding:40px 32px 32px 32px; font-family:Arial, Helvetica, sans-serif;">
              <h1 style="margin:0 0 16px 0; font-size:22px; line-height:30px; color:#1e293b;">Welcome aboard!</h1>

              <p style="margin:0 0 16px 0; font-size:16px; line-height:24px; color:#475569;">Hello ${fullName},</p>

              <p style="margin:0 0 28px 0; font-size:16px; line-height:24px; color:#475569;">
                We're thrilled to have you on board. To finish setting up your account, please enter the verification code below.
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" bgcolor="#f0f7ff" style="border-radius:12px; padding:24px 16px; border:1px solid #b9dbfa;">
                    <span style="font-family:'Courier New', Courier, monospace; font-size:36px; font-weight:bold; letter-spacing:10px; color:#1f5c99;">${otp}</span>
                  </td>
                </tr>
              </table>

              <p style="margin:24px 0 0 0; font-size:14px; line-height:22px; color:#64748b; text-align:center;">
                This code expires at <strong style="color:#1f5c99;">${otpExpiresAt}</strong> (WAT).
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:32px 0 24px 0;">
                <tr><td style="border-top:1px solid #e3ecf7; font-size:0; line-height:0;">&nbsp;</td></tr>
              </table>

              <p style="margin:0; font-size:14px; line-height:22px; color:#64748b;">
                <strong style="color:#1e293b;">Didn't sign up?</strong> You can safely ignore this email. No account will be activated without this code.
              </p>
            </td>
          </tr>

          <tr>
            <td bgcolor="#f5f8fc" align="center" style="padding:24px 32px; font-family:Arial, Helvetica, sans-serif; border-top:1px solid #e3ecf7;">
              <p style="margin:0 0 6px 0; font-size:12px; line-height:18px; color:#64748b;">This is an automated email from Facebook Clone. Please don't reply.</p>
              <p style="margin:0; font-size:12px; line-height:18px; color:#94a3b8;">&copy; ${new Date().getFullYear()} Facebook Clone. All rights reserved.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
   `Welcome to Facebook Clone!

Hello ${fullName},

We're thrilled to have you on board. Your verification code is: ${otp}

This code expires at ${otpExpiresAt} (WAT).

Didn't sign up? You can safely ignore this email.`
}