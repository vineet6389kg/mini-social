import { useState } from "react";
import { Card, CardContent, Typography, TextField, IconButton, Button, Box, Alert } from "@mui/material";
import { PhotoCameraOutlined, Send } from "@mui/icons-material";
import api from "../api";

export default function CreatePost({ onPost, isGuest, onLogin }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const pickImage = (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return setError("Image must be under 2 MB");
    const reader = new FileReader();
    reader.onload = () => { setImage(reader.result); setError(""); };
    reader.readAsDataURL(file);
  };

  const submit = async () => {
    if (isGuest) return onLogin();
    setBusy(true);
    try {
      const { data } = await api.post("/posts", { text, image });
      onPost(data);
      setText(""); setImage(""); setError("");
    } catch {
      setError("Could not post, try again");
    }
    setBusy(false);
  };

  return (
    <Card variant="outlined" sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>Create Post</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField variant="standard" fullWidth multiline minRows={2} placeholder="What's on your mind?"
          value={text} onChange={(e) => setText(e.target.value)} />
        {image && (
          <>
            <Box component="img" src={image} alt="preview" sx={{ width: "100%", mt: 1, borderRadius: 2 }} />
            <Button color="error" onClick={() => setImage("")}>Remove image</Button>
          </>
        )}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
          <IconButton component="label" color="primary" aria-label="Add image">
            <PhotoCameraOutlined />
            <input hidden type="file" accept="image/*" onChange={pickImage} />
          </IconButton>
          <Button variant="contained" startIcon={<Send />} sx={{ borderRadius: 5, px: 3 }}
            disabled={busy || (!text.trim() && !image)} onClick={submit}>Post</Button>
        </Box>
      </CardContent>
    </Card>
  );
}