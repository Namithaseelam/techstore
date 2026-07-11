import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Login | TechStore",

  description: "Login to TechStore",
};

export default function LoginPage() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <LoginForm />
        </div>
      </div>
    </section>
  );
}
