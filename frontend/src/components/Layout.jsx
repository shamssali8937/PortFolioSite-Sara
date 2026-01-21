import { AppBar, Toolbar, Button, Avatar } from "@mui/material";
import { Link } from "react-router-dom";

const Layout = ({ children }) => (
  <div className="bg-[#0b0f19] text-white font-sans">
    <AppBar position="fixed" color="transparent" elevation={0}>
      <Toolbar className="flex justify-between backdrop-blur-xl bg-black/40 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Avatar className="bg-indigo-500">S</Avatar>
          <h1 className="font-semibold tracking-wide text-indigo-300">Sara</h1>
        </div>
        <div className="space-x-6">
          {["Home", "About", "Contact"].map(item => (
            <Button key={item} component={Link} to={item === "Home" ? "/" : `/${item.toLowerCase()}`} className="!text-white !tracking-wide">
              {item}
            </Button>
          ))}
        </div>
      </Toolbar>
    </AppBar>
    <div className="pt-15">{children}</div>
  </div>
);

export default Layout;
