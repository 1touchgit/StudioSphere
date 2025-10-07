import { Divider, ListItemIcon, Menu, MenuItem } from "@mui/material";
import AppContext from "context/AppContext";
import React, { useContext } from "react";
import ProductListItem from "../ProductListItem";

export default function NotificationsMenu() {
  const { savedItems } = useContext(AppContext);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <div className="">
      <button
        className="relative pr-2"
        onClick={handleClick}
        aria-controls={open ? "account-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
      >
        <i className="fa-regular fa-bookmark"></i>
        <span className="absolute top-0 left-2.5 w-4 h-4 rounded-full bg-primary text-xs font-semibold text-neutral2">
          {savedItems?.length || "0"}
        </span>
      </button>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
              mt: 2.5,
              "& .MuiAvatar-root": {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              "&:before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <div className="w-80 flex flex-col min-h-[300px] p-2">
          {false ? (
            <div className="grid">
              {savedItems?.map((item: any, index: number) => {
                return <div key={index} className="">test</div>;
              })}
            </div>
          ) : (
            <div className="grid place-items-center h-full w-full">
              <span className="text-sm font-bold">No Saved Items !</span>
            </div>
          )}
        </div>
      </Menu>
    </div>
  );
}
