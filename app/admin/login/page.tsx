import { redirect } from "next/navigation";
import Image from "next/image";
import { currentUser } from "@/lib/auth";
import { chatGPTSignInPath, getChatGPTUser } from "@/app/chatgpt-auth";
export default async function Login() {
  if (await currentUser()) redirect("/admin");
  const identity = await getChatGPTUser();
  return (
    <main className="login-page">
      <div className="login-card">
        <Image
          src="/images/comfi-logo.png"
          width={64}
          height={64}
          alt="COMFI FOODS"
        />
        <span className="pill">CONTENT STUDIO</span>
        <h1 className="u">Xush kelibsiz.</h1>
        <p>Saytni boshqarish uchun hisobingizga kiring.</p>
        {identity ? (
          <p>Bu ChatGPT hisobiga admin panelga kirish huquqi berilmagan.</p>
        ) : (
          <a className="btn" href={chatGPTSignInPath("/admin")} target="_top">
            ChatGPT bilan kirish
          </a>
        )}
        <a href="/">← Saytga qaytish</a>
      </div>
    </main>
  );
}
