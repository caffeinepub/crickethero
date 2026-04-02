import { c as createLucideIcon, M as useNavigate, G as useAuth, r as reactExports, j as jsxRuntimeExports, I as Input, K as ue } from "./index-D-wXii3x.js";
import { B as Button } from "./button-DGZrV6Ck.js";
import { L as Label } from "./label-B4yuRXwM.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Dh6lyTkL.js";
import { m as motion } from "./proxy-BnB-yIdL.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode);
function LoginPage() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [loginEmail, setLoginEmail] = reactExports.useState("");
  const [loginPassword, setLoginPassword] = reactExports.useState("");
  const [showLoginPw, setShowLoginPw] = reactExports.useState(false);
  const [loginError, setLoginError] = reactExports.useState("");
  const [loginLoading, setLoginLoading] = reactExports.useState(false);
  const [signupName, setSignupName] = reactExports.useState("");
  const [signupEmail, setSignupEmail] = reactExports.useState("");
  const [signupPassword, setSignupPassword] = reactExports.useState("");
  const [signupConfirm, setSignupConfirm] = reactExports.useState("");
  const [showSignupPw, setShowSignupPw] = reactExports.useState(false);
  const [signupError, setSignupError] = reactExports.useState("");
  const [signupLoading, setSignupLoading] = reactExports.useState(false);
  const handleLogin = async (e) => {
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
      ue.success("Logged in successfully!");
      navigate({ to: "/" });
    } else {
      setLoginError("Invalid email or password");
    }
  };
  const handleSignup = async (e) => {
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
    ue.success("Account created successfully!");
    navigate({ to: "/" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen bg-cricket-off-white flex items-center justify-center px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5 },
      className: "w-full max-w-md",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-3xl font-display font-black", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "CRICKET" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cricket-green", children: "HERO" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Your premium cricket gear destination" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-cricket-border rounded-2xl shadow-card p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "login", "data-ocid": "login.section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "w-full mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              TabsTrigger,
              {
                value: "login",
                className: "flex-1",
                "data-ocid": "login.tab",
                children: "Login"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              TabsTrigger,
              {
                value: "signup",
                className: "flex-1",
                "data-ocid": "login.tab",
                children: "Sign Up"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "login", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleLogin,
              className: "space-y-4",
              "data-ocid": "login.panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "login-email",
                      className: "text-xs font-semibold mb-1.5 block",
                      children: "Email"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "login-email",
                      type: "email",
                      placeholder: "you@example.com",
                      value: loginEmail,
                      onChange: (e) => setLoginEmail(e.target.value),
                      autoComplete: "email",
                      "data-ocid": "login.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "login-password",
                        className: "text-xs font-semibold",
                        children: "Password"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "text-xs text-cricket-green hover:underline",
                        "data-ocid": "login.link",
                        children: "Forgot password?"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "login-password",
                        type: showLoginPw ? "text" : "password",
                        placeholder: "••••••••",
                        value: loginPassword,
                        onChange: (e) => setLoginPassword(e.target.value),
                        autoComplete: "current-password",
                        "data-ocid": "login.input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setShowLoginPw(!showLoginPw),
                        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                        "data-ocid": "login.toggle",
                        children: showLoginPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
                      }
                    )
                  ] })
                ] }),
                loginError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-cricket-red text-xs",
                    "data-ocid": "login.error_state",
                    children: loginError
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    className: "w-full bg-cricket-green text-white hover:bg-cricket-green-hover font-bold h-10",
                    disabled: loginLoading,
                    "data-ocid": "login.submit_button",
                    children: loginLoading ? "Logging in..." : "Login"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-center text-muted-foreground", children: [
                  "Demo admin:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "bg-muted px-1 rounded", children: "admin@crickethero.com" }),
                  " ",
                  "/ ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "bg-muted px-1 rounded", children: "admin123" })
                ] })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "signup", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSignup,
              className: "space-y-4",
              "data-ocid": "signup.panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "signup-name",
                      className: "text-xs font-semibold mb-1.5 block",
                      children: "Full Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "signup-name",
                      type: "text",
                      placeholder: "Rahul Sharma",
                      value: signupName,
                      onChange: (e) => setSignupName(e.target.value),
                      autoComplete: "name",
                      "data-ocid": "signup.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "signup-email",
                      className: "text-xs font-semibold mb-1.5 block",
                      children: "Email"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "signup-email",
                      type: "email",
                      placeholder: "you@example.com",
                      value: signupEmail,
                      onChange: (e) => setSignupEmail(e.target.value),
                      autoComplete: "email",
                      "data-ocid": "signup.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "signup-password",
                      className: "text-xs font-semibold mb-1.5 block",
                      children: "Password"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "signup-password",
                        type: showSignupPw ? "text" : "password",
                        placeholder: "••••••••",
                        value: signupPassword,
                        onChange: (e) => setSignupPassword(e.target.value),
                        autoComplete: "new-password",
                        "data-ocid": "signup.input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setShowSignupPw(!showSignupPw),
                        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                        "data-ocid": "signup.toggle",
                        children: showSignupPw ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "signup-confirm",
                      className: "text-xs font-semibold mb-1.5 block",
                      children: "Confirm Password"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "signup-confirm",
                      type: "password",
                      placeholder: "••••••••",
                      value: signupConfirm,
                      onChange: (e) => setSignupConfirm(e.target.value),
                      autoComplete: "new-password",
                      "data-ocid": "signup.input"
                    }
                  )
                ] }),
                signupError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-cricket-red text-xs",
                    "data-ocid": "signup.error_state",
                    children: signupError
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    className: "w-full bg-cricket-green text-white hover:bg-cricket-green-hover font-bold h-10",
                    disabled: signupLoading,
                    "data-ocid": "signup.submit_button",
                    children: signupLoading ? "Creating account..." : "Sign Up"
                  }
                )
              ]
            }
          ) })
        ] }) })
      ]
    }
  ) });
}
export {
  LoginPage as default
};
