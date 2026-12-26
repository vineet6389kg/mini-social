import { useState } from "react";
import { Card, CardHeader, CardContent, CardActions, Avatar, Typography, Button, Box, TextField, Stack } from "@mui/material";
import { Favorite, FavoriteBorder, ChatBubbleOutline } from "@mui/icons-material";
import api from "../api";

export default function PostCard({ post, me, onChange }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const liked = post.likes.includes(me);

  // Update the screen first, then save on server
  const like = async () => {
    onChange({ ...post, likes: liked ? post.likes.filter((u) => u !== me) : [...post.likes, me] });
    try {
      const { data } = await api.post(`/posts/${post._id}/like`);
      onChange(data);
    } catch {
      onChange(post); // undo if it failed
    }
  };

  const comment = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const { data } = await api.post(`/posts/${post._id}/comment`, { text });
    onChange(data);
    setText("");
  };

  return (
    <Card variant="outlined" sx={{ mb: 2 }}>
      <CardHeader avatar={<Avatar>{post.username[0].toUpperCase()}</Avatar>}
        title={<b>{post.username}</b>} subheader={new Date(post.createdAt).toLocaleString()} />
      <CardContent sx={{ pt: 0 }}>
        <Typography sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{post.text}</Typography>
        {post.image && <Box component="img" src={post.image} alt="post" sx={{ width: "100%", mt: 1, borderRadius: 2 }} />}
      </CardContent>
      <CardActions sx={{ justifyContent: "space-around", borderTop: 1, borderColor: "divider" }}>
        <Button color={liked ? "error" : "inherit"} startIcon={liked ? <Favorite /> : <FavoriteBorder />} onClick={like}>
          {post.likes.length}
        </Button>
        <Button color="inherit" startIcon={<ChatBubbleOutline />} onClick={() => setOpen(!open)}>
          {post.comments.length}
        </Button>
      </CardActions>
      {open && (
        <CardContent>
          {post.likes.length > 0 && (
            <Typography variant="caption">Liked by {post.likes.join(", ")}</Typography>
          )}
          {post.comments.map((c) => (
            <Typography key={c._id} variant="body2" mb={0.5}><b>{c.username}</b> {c.text}</Typography>
          ))}
          <Stack component="form" direction="row" spacing={1} mt={1} onSubmit={comment}>
            <TextField size="small" fullWidth placeholder="Write a comment"
              value={text} onChange={(e) => setText(e.target.value)} />
            <Button type="submit">Send</Button>
          </Stack>
        </CardContent>
      )}
    </Card>
  );
}