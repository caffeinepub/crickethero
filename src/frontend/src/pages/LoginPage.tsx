import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../context/AppContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Signup state
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const [showSignupPw, setShowSignupPw] = useState(false);
  const [signupError, setSignupError] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (!loginEmail || !loginPassword) {
      setLoginError("Please fill in all fields");
      return;
    }
    setLoginLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const success = login(loginEmail, loginPassword);
    setLoginLoading(false);
    if (success) {
      toast.success("Logged in successfully!");
      navigate({ to: "/" });
    } else {
      setLoginError("Invalid email or password");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError("");
    if (!signupName || !signupEmail || !signupPassword || !signupConfirm) {
      setSignupError("Please fill in all fields");
      return;
    }
    if (signupPassword !== signupConfirm) {
      setSignupError("Passwords do not match");
      return;
    }
    if (signupPassword.length < 6) {
      setSignupError("Password must be at least 6 characters");
      return;
    }
    setSignupLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    signup(signupName, signupEmail, signupPassword);
    setSignupLoading(false);
    toast.success("Account created successfully!");
    navigate({ to: "/" });
  };

  return (
    <main className="min-h-screen bg-cricket-off-white flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-black">
            <span className="text-foreground">CRICKET</span>
            <span className="text-cricket-green">HERO</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Your premium cricket gear destination
          </p>
        </div>

        <div className="bg-card border border-cricket-border rounded-2xl shadow-card p-6">
          <Tabs defaultValue="login" data-ocid="login.section">
            <TabsList className="w-full mb-6">
              <TabsTrigger
                value="login"
                className="flex-1"
                data-ocid="login.tab"
              >
                Login
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="flex-1"
                data-ocid="login.tab"
              >
                Sign Up
              </TabsTrigger>
            </TabsList>

            {/* Login Tab */}
            <TabsContent value="login">
              <form
                onSubmit={handleLogin}
                className="space-y-4"
                data-ocid="login.panel"
              >
                <div>
                  <Label
                    htmlFor="login-email"
                    className="text-xs font-semibold mb-1.5 block"
                  >
                    Email
                  </Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    autoComplete="email"
                    data-ocid="login.input"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <Label
                      htmlFor="login-password"
                      className="text-xs font-semibold"
                    >
                      Password
                    </Label>
                    <button
                      type="button"
                      className="text-xs text-cricket-green hover:underline"
                      data-ocid="login.link"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Input
                      id="login-password"
                      type={showLoginPw ? "text" : "password"}
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      autoComplete="current-password"
                      data-ocid="login.input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPw(!showLoginPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      data-ocid="login.toggle"
                    >
                      {showLoginPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                {loginError && (
                  <p
                    className="text-cricket-red text-xs"
                    data-ocid="login.error_state"
                  >
                    {loginError}
                  </p>
                )}
                <Button
                  type="submit"
                  className="w-full bg-cricket-green text-white hover:bg-cricket-green-hover font-bold h-10"
                  disabled={loginLoading}
                  data-ocid="login.submit_button"
                >
                  {loginLoading ? "Logging in..." : "Login"}
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Demo admin:{" "}
                  <code className="bg-muted px-1 rounded">
                    admin@crickethero.com
                  </code>{" "}
                  / <code className="bg-muted px-1 rounded">admin123</code>
                </p>
              </form>
            </TabsContent>

            {/* Signup Tab */}
            <TabsContent value="signup">
              <form
                onSubmit={handleSignup}
                className="space-y-4"
                data-ocid="signup.panel"
              >
                <div>
                  <Label
                    htmlFor="signup-name"
                    className="text-xs font-semibold mb-1.5 block"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="Rahul Sharma"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    autoComplete="name"
                    data-ocid="signup.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="signup-email"
                    className="text-xs font-semibold mb-1.5 block"
                  >
                    Email
                  </Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    autoComplete="email"
                    data-ocid="signup.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="signup-password"
                    className="text-xs font-semibold mb-1.5 block"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showSignupPw ? "text" : "password"}
                      placeholder="••••••••"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      autoComplete="new-password"
                      data-ocid="signup.input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPw(!showSignupPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      data-ocid="signup.toggle"
                    >
                      {showSignupPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div>
                  <Label
                    htmlFor="signup-confirm"
                    className="text-xs font-semibold mb-1.5 block"
                  >
                    Confirm Password
                  </Label>
                  <Input
                    id="signup-confirm"
                    type="password"
                    placeholder="••••••••"
                    value={signupConfirm}
                    onChange={(e) => setSignupConfirm(e.target.value)}
                    autoComplete="new-password"
                    data-ocid="signup.input"
                  />
                </div>
                {signupError && (
                  <p
                    className="text-cricket-red text-xs"
                    data-ocid="signup.error_state"
                  >
                    {signupError}
                  </p>
                )}
                <Button
                  type="submit"
                  className="w-full bg-cricket-green text-white hover:bg-cricket-green-hover font-bold h-10"
                  disabled={signupLoading}
                  data-ocid="signup.submit_button"
                >
                  {signupLoading ? "Creating account..." : "Sign Up"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </motion.div>
    </main>
  );
}
