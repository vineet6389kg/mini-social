import { useEffect, useState } from "react";
import { Container, Box, Typography, Chip, IconButton, Avatar, TextField, Button, Paper, Stack, BottomNavigation, BottomNavigationAction } from "@mui/material";
import { DarkModeOutlined, Home, Assignment, Public, Leaderboard, Chat } from "@mui/icons-material";
import api from "../api";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

const tabs = [["all", "All Post"], ["liked", "Most Liked"], ["commented", "Most Commented"]];

export default function Feed({ username, logout, toggleMode }) {
  const [posts, setPosts] = useState([]);
  const [sort, setSort] = useState("all");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    let ignore = false;
    setStatus("Loading...");
    api.get(`/posts?sort=${sort}&page=${page}`)
      .then(({ data }) => {
        if (ignore) return;
        setPosts((old) => page === 1 ? data.posts
          : [...old, ...data.posts.filter((p) => !old.some((o) => o._id === p._id))]);
        setHasMore(data.hasMore);
        setStatus("");
      })
      .catch(() => !ignore && setStatus("Could not load posts. Refresh the page."));
    return () => { ignore = true; };
  }, [sort, page]);

  const changeTab = (value) => {
    if (value === sort) return;
    setPosts([]); setPage(1); setSort(value);
  };
  const update = (post) => setPosts((old) => old.map((p) => (p._id === post._id ? post : p)));
  const shown = posts.filter((p) =>
    `${p.username} ${p.text}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <Container maxWidth="sm" sx={{ pt: 2, pb: 10 }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <Typography variant="h5" fontWeight="bold" flexGrow={1}>Social</Typography>
        <Chip label="50 ⭐" />
        <Chip label="₹0.0" />
        <IconButton onClick={toggleMode} aria-label="Change theme"><DarkModeOutlined sx={{ color: "#facc15" }} /></IconButton>
        <Avatar sx={{ bgcolor: "orange" }}>{username[0].toUpperCase()}</Avatar>
        <Button size="small" onClick={logout}>Logout</Button>
      </Box>

      <TextField fullWidth size="small" placeholder="Search users, posts..." sx={{ mb: 2 }}
        value={search} onChange={(e) => setSearch(e.target.value)} />

      <Paper sx={{ p: 2, mb: 2, background: "linear-gradient(90deg,#14204a,#312e81)", color: "white" }}>
        <b>Daily Social Rewards</b>
        <Typography variant="body2">Complete tasks to earn bonus points</Typography>
      </Paper>

      <CreatePost onPost={(post) => setPosts((old) => [post, ...old])} />

      <Stack direction="row" spacing={1} mb={2} sx={{ overflowX: "auto" }}>
        {tabs.map(([value, label]) => (
          <Chip key={value} label={label} onClick={() => changeTab(value)}
            color={sort === value ? "primary" : "default"} variant="outlined" />
        ))}
      </Stack>

      {shown.map((p) => <PostCard key={p._id} post={p} me={username} onChange={update} />)}
      <Typography align="center">{status}</Typography>
      {hasMore && !status && <Button fullWidth onClick={() => setPage(page + 1)}>Load more</Button>}

      <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 10 }}>
        <BottomNavigation showLabels value={2}>
          <BottomNavigationAction label="Home" icon={<Home />} />
          <BottomNavigationAction label="Tasks" icon={<Assignment />} />
          <BottomNavigationAction label="Social" icon={<Public />} />
          <BottomNavigationAction label="Leader Board" icon={<Leaderboard />} />
          <BottomNavigationAction label="Chat" icon={<Chat />} />
        </BottomNavigation>
      </Paper>
    </Container>
  );
}