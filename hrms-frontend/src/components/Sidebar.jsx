import { Drawer, List, ListItemButton, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <Drawer variant="permanent">
      <List>
        <ListItemButton component={Link} to="/">
          <ListItemText primary="Dashboard" />
        </ListItemButton>
        <ListItemButton component={Link} to="/employees">
          <ListItemText primary="Employees" />
        </ListItemButton>
        <ListItemButton component={Link} to="/attendance">
          <ListItemText primary="Attendance" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}
