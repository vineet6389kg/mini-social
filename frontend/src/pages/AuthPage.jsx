import { useState } from "react";
import { Container, Paper, Typography, TextField, Button, Alert, Stack } from "@mui/material";
import api from "../api";

export default function AuthPage({ login }) {
  const [isSignup, setIsSignup] = useState(false);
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
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" fontWeight="bold" mb={2}>{isSignup ? "Create account" : "Login"}</Typography>
        <Stack component="form" spacing={2} onSubmit={submit}>
          {error && <Alert severity="error">{error}</Alert>}
          {isSignup && <TextField name="username" label="Username" onChange={change} required />}
          <TextField name="email" type="email" label="Email" onChange={change} required />
          <TextField name="password" type="password" label="Password" onChange={change} required />
          <Button type="submit" variant="contained">{isSignup ? "Sign up" : "Login"}</Button>
          <Button onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Have an account? Login" : "New user? Sign up"}
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}