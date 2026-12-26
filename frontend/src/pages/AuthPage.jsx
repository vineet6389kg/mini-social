import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, TextField, Button, Alert, Stack } from "@mui/material";
import api from "../api";

export default function AuthPage({ startMode, login, onClose }) {
  const [isSignup, setIsSignup] = useState(startMode === "signup");
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post(isSignup ? "/auth/signup" : "/auth/login", form);
      login(data);
    } catch (err) {
      setError(err.response?.data?.message || "Server not reachable");
    }
  };

  return (
    <Dialog open onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: "bold" }}>{isSignup ? "Create account" : "Welcome back"}</DialogTitle>
      <DialogContent>
        <Stack component="form" spacing={2} onSubmit={submit} sx={{ pt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}
          {isSignup && <TextField name="username" label="Username" onChange={change} required />}
          <TextField name="email" type="email" label="Email" onChange={change} required />
          <TextField name="password" type="password" label="Password" onChange={change} required />
          <Button type="submit" variant="contained" size="large">{isSignup ? "Sign up" : "Login"}</Button>
          <Button onClick={() => { setIsSignup(!isSignup); setError(""); }}>
            {isSignup ? "Have an account? Login" : "New user? Sign up"}
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}