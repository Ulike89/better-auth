import { Resend } from "resend";

export const sendCustomEmail = async (user: UserAuth, url: string) => {
    const body: string = `
<div style="margin:0; padding:0; background-color:#f4f6f8; font-family: Arial, Helvetica, sans-serif;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f8; padding:30px 15px;">
                <tr>
                    <td align="center">
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
                            <tr>
                                <td style="background: linear-gradient(135deg, #4f46e5, #7c3aed); padding:32px 24px; text-align:center;">
                                    <h1 style="margin:0; color:#ffffff; font-size:24px; font-weight:700; letter-spacing:0.5px;">
                                        Verifica tu correo electrónico
                                    </h1>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:36px 32px 20px 32px; color:#333333; font-size:16px; line-height:1.6;">
                                    <p style="margin:0 0 16px 0;">Hola <strong>${user.name}</strong>,</p>
                                    <p style="margin:0 0 16px 0;">
                                        Gracias por registrarte en <strong>Julio Monroy</strong>. Para completar tu registro y activar tu cuenta, necesitamos verificar que este correo electrónico es tuyo.
                                    </p>
                                    <p style="margin:0 0 28px 0;">
                                        Pulsa el siguiente botón para confirmar tu dirección:
                                    </p>
                                    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 28px auto;">
                                        <tr>
                                            <td align="center" style="border-radius:8px; background-color:#4f46e5;">
                                                <a href=${url}
                                                    style="display:inline-block; padding:14px 36px; font-size:16px; font-weight:bold; color:#ffffff; text-decoration:none; border-radius:8px; background-color:#4f46e5;">
                                                    Verificar mi correo
                                                </a>
                                            </td>
                                        </tr>
                                    </table>
                                    <p style="margin:0 0 16px 0; font-size:14px; color:#555555;">
                                        Este enlace caducará en <strong>1 hora</strong> por motivos de seguridad. Si el botón no funciona, copia y pega la siguiente URL en tu navegador:
                                    </p>
                                    <p style="margin:0 0 28px 0; padding:12px 16px; background-color:#f4f6f8; border-left:4px solid #4f46e5; border-radius:6px; font-size:13px; color:#4f46e5; word-break:break-all;">
                                        <a href=${url} style="color:#4f46e5; text-decoration:underline;">
                                            ${url}
                                        </a>
                                    </p>
                                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fff8e1; border-radius:8px; margin-bottom:24px;">
                                        <tr>
                                            <td style="padding:14px 16px; font-size:14px; color:#8a6d3b; line-height:1.5;">
                                                <strong>¿No has creado una cuenta?</strong><br>
                                                    Si no solicitaste este registro, puedes ignorar este mensaje. No se activará ninguna cuenta sin tu confirmación.
                                            </td>
                                        </tr>
                                    </table>
                                    <p style="margin:0 0 8px 0; font-size:14px; color:#555555;">
                                        ¿Necesitas ayuda? Responde a este correo o escríbenos a
                                        <a href="mailto:electronica89@gmail.com" style="color:#4f46e5; text-decoration:none;">electronica89@gmail.com</a>.
                                    </p>
                                    <p style="margin:24px 0 0 0; color:#333333;">
                                        Un saludo,<br>
                                            <strong>El equipo de Julio Monroy</strong>
                                    </p>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:20px 32px; background-color:#f9fafb; border-top:1px solid #e5e7eb; text-align:center; font-size:12px; color:#9ca3af; line-height:1.5;">
                                    Recibes este correo porque te registraste en Julio Monroy.<br>
                                        © ${new Date(Date.now()).getFullYear()} Julio Monroy. Todos los derechos reservados.
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </div>
`
    const resend = new Resend(process.env.EMAIL_API_KEY);
    await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: user.email,
        subject: `Email's Verification`,
        html: body
    });
}