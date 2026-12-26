import { useEffect, useState } from "react";
import { Container, Box, Typography, Chip, IconButton, Avatar, TextField, Button, Paper, Stack, Menu, MenuItem, BottomNavigation, BottomNavigationAction } from "@mui/material";
import { DarkModeOutlined, Home, Assignment, Public, Leaderboard, Chat } from "@mui/icons-material";
import api from "../api";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

const tabs = [["all", "All Post"], ["liked", "Most Liked"], ["commented", "Most Commented"]];

export default function Feed({ username, logout, toggleMode, openAuth }) {
  const [posts, setPosts] = useState([]);
  const [sort, setSort] = useState("all");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [menu, setMenu] = useState(null);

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
    <Container maxWidth="sm" sx={{ pb: 10 }}>
      {/* Header: title on left, icons on right */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: "bold" }}>Social</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip label="50 ⭐" />
          <Chip label="₹0.0" />
          <IconButton onClick={toggleMode} aria-label="Change theme">
            <DarkModeOutlined sx={{ color: "#facc15" }} />
          </IconButton>
          <IconButton sx={{ p: 0 }} aria-label="Account"
            onClick={(e) => (username ? setMenu(e.currentTarget) : openAuth("login"))}>
            <Avatar sx={{ bgcolor: "orange" }}>{username?.[0].toUpperCase()}</Avatar>
          </IconButton>
        </Box>
        <Menu anchorEl={menu} open={!!menu} onClose={() => setMenu(null)}>
          <MenuItem disabled>{username}</MenuItem>
          <MenuItem onClick={() => { setMenu(null); logout(); }}>Logout</MenuItem>
        </Menu>
      </Box>

      <TextField fullWidth size="small" placeholder="Search users, posts..." sx={{ mb: 2 }}
        value={search} onChange={(e) => setSearch(e.target.value)} />

      <Paper sx={{ p: 2, mb: 2, background: "linear-gradient(90deg,#14204a,#312e81)", color: "white" }}>
        <Typography sx={{ fontWeight: "bold" }}>Daily Social Rewards</Typography>
        <Typography variant="body2">Complete tasks to earn bonus points</Typography>
        {!username && (
          <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
            <Button variant="contained" onClick={() => openAuth("login")}>Login</Button>
            <Button variant="outlined" color="inherit" onClick={() => openAuth("signup")}>Sign up</Button>
          </Stack>
        )}
      </Paper>

      <CreatePost isGuest={!username} onLogin={() => openAuth("login")}
        onPost={(post) => setPosts((old) => [post, ...old])} />

      <Stack direction="row" spacing={1} sx={{ mb: 2, overflowX: "auto" }}>
        {tabs.map(([value, label]) => (
          <Chip key={value} label={label} onClick={() => changeTab(value)}
            color={sort === value ? "primary" : "default"} variant="outlined" />
        ))}
      </Stack>

      {shown.map((p) => (
        <PostCard key={p._id} post={p} me={username} onChange={update} onLogin={() => openAuth("login")} />
      ))}
      <Typography align="center">{status || (shown.length === 0 && "No posts found")}</Typography>
      {hasMore && !status && <Button fullWidth onClick={() => setPage(page + 1)}>Load more</Button>}

      <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 10 }}>
        <BottomNavigation showLabels value={2} sx={{ maxWidth: 600, mx: "auto" }}>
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