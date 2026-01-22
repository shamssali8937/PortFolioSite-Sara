import { AppBar, Toolbar, Button, Avatar } from "@mui/material";
import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="text-white">
      <AppBar position="fixed" color="transparent" elevation={0}>
        <Toolbar className="flex justify-between backdrop-blur bg-black/40 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Avatar alt="sara" src="sara.jpeg" />
            <span className="font-semibold text-indigo-300 text-[20px]">Sara Afzal</span>
          </div>
          <div className="space-x-2 sm:space-x-6">
            {["Home", "About", "Contact"].map((p) => (
              <Button key={p} component={Link} to={p === "Home" ? "/" : `/${p.toLowerCase()}`} className="!text-white">
                {p}
              </Button>
            ))}
          </div>
        </Toolbar>
      </AppBar>
      <div className="pt-20">{children}</div>
    </div>
  );
}
