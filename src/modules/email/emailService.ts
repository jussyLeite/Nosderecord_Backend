import nodemailer from 'nodemailer';

// Configuração do transporter (ex: Gmail, SendGrid, Mailtrap, etc.)
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.mailtrap.io",
  port: Number(process.env.EMAIL_PORT) || 2525,
  auth: {
    user: process.env.EMAIL_USER || "",
    pass: process.env.EMAIL_PASS || "",
  },
});

export async function sendSongStatusEmail(
  artistEmail: string, 
  artistName: string, 
  songTitle: string, 
  status: string
) {
  let subject = "";
  let message = "";

  switch (status) {
    case "PUBLISHED":
      subject = "🎵 A sua música foi aprovada e publicada!";
      message = `Olá ${artistName}, temos excelentes notícias! A sua música "${songTitle}" foi aprovada pela moderação da Nosde Record e já se encontra publicada no catálogo oficial da plataforma.`;
      break;
    case "REJECTED":
      subject = "❌ Atualização sobre a sua submissão na Nosde Record";
      message = `Olá ${artistName}, lamentamos informar que a sua submissão da música "${songTitle}" não foi aprovada para publicação neste momento. Pode submeter uma nova versão ou entrar em contacto com o suporte.`;
      break;
    case "PROCESSING":
      subject = "⚙️ A sua música está em processamento";
      message = `Olá ${artistName}, a sua música "${songTitle}" entrou na fase de processamento técnico e verificação de metadados na Nosde Record.`;
      break;
    default:
      subject = "📝 Atualização no estado da sua música";
      message = `Olá ${artistName}, o estado da sua música "${songTitle}" foi alterado para: ${status}.`;
  }

  try {
    await transporter.sendMail({
      from: '"Nosde Record" <no-reply@nosderecord.com>',
      to: artistEmail,
      subject: subject,
      text: message,
      html: `<div style="font-family: Arial, sans-serif; background-color: #121212; color: #fff; padding: 24px; border-radius: 8px;">
        <h2 style="color: #1ed760;">Nosde Record - Moderação</h2>
        <p>${message}</p>
        <hr style="border: 0; border-top: 1px solid #333; margin: 20px 0;" />
        <p style="font-size: 12px; color: #888;">Esta é uma mensagem automática, por favor não responda.</p>
      </div>`,
    });
  } catch (error) {
    console.error("Erro ao enviar e-mail de notificação:", error);
  }
}