
import { Component } from "react";
import "./sidebar.css";
import SidebarLink from "./SidebarLink";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PublicIcon from '@mui/icons-material/Public';
import ExploreIcon from '@mui/icons-material/Explore';
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import OfflineBoltOutlinedIcon from '@mui/icons-material/OfflineBoltOutlined';
import PostAddOutlinedIcon from '@mui/icons-material/PostAddOutlined';
import CallMadeOutlinedIcon from '@mui/icons-material/CallMadeOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined';
import AccessibilityNewOutlinedIcon from '@mui/icons-material/AccessibilityNewOutlined';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { getIdentity } from "../../utils/identity-storage";

const options = [
    { link: 'Bookmarks', icon: <BookmarkBorderOutlinedIcon /> },
    { link: 'List', icon: <ListAltOutlinedIcon /> },
    { link: 'Topic', icon: <ChatOutlinedIcon /> },
    { link: 'Moments', icon: <OfflineBoltOutlinedIcon /> },
    { link: 'Newsletters', icon: <PostAddOutlinedIcon /> },
    { link: 'Twitter Ads', icon: <CallMadeOutlinedIcon /> },
    { link: 'Analytics', icon: <BarChartOutlinedIcon /> },
    { link: 'Settings', icon: <SettingsOutlinedIcon /> },
    { link: 'Help Center', icon: <HelpOutlineOutlinedIcon /> },
    { link: 'Display', icon: <BrushOutlinedIcon /> },
    { link: 'Keyboard shortcuts', icon: <AccessibilityNewOutlinedIcon /> },
];

type PropsType = {
    refreshMainCourse: any
}

type StateType = {
    open: boolean
}

export class Sidebar extends Component<PropsType, StateType> {

    constructor(props: PropsType) {
        super(props);

        this.state = {
            open: false
        };
    }

    handleClose() {
        this.setState({
            open: false
        });
    }

    handleClick() {
        this.setState({
            open: true
        });
    }

    render() {

        var vb = "0,0,24,24"
        var userID = getIdentity()?.userID ?? "";

        return (
            <div className="sidebar2">
                <SidebarLink refreshMainCourse={this.props.refreshMainCourse} text="Home"
                    Icon={<HomeIcon viewBox={vb} />} href="/" />
                <SidebarLink refreshMainCourse={this.props.refreshMainCourse} text="Explore"
                    Icon={<ExploreIcon viewBox={vb} />} href="/explore/" />
                <SidebarLink refreshMainCourse={this.props.refreshMainCourse} text="Timeline"
                    Icon={<PublicIcon viewBox={vb} />} href="/timeline/" />
                <SidebarLink refreshMainCourse={this.props.refreshMainCourse} text="Search"
                    Icon={<SearchIcon viewBox={vb} />} href="/search?wd=" />
                <SidebarLink refreshMainCourse={this.props.refreshMainCourse} text="Notifications"
                    Icon={<NotificationsNoneIcon viewBox={vb} />} href="/notification/" />
                <SidebarLink refreshMainCourse={this.props.refreshMainCourse} text="Bookmarks"
                    Icon={<BookmarkBorderOutlinedIcon viewBox={vb} />} href="/bookmark/" />
                <SidebarLink refreshMainCourse={this.props.refreshMainCourse} text="Lists"
                    Icon={<ListAltIcon viewBox={vb} />} href="/list/" />
                <SidebarLink refreshMainCourse={this.props.refreshMainCourse} text="Profile"
                    Icon={<PermIdentityIcon viewBox={vb} />} href={`/p/${userID}/`} />
                {/* <Button onClick={this.handleClick.bind(this)} id="moreLinks">
                    <NotificationsNoneIcon viewBox={vb} /> More
                </Button> */}
                {/* <Button id="tweet">
                    Post
                </Button> */}

                <Menu
                    id="long-menu"
                    open={this.state.open}
                    onClose={this.handleClose.bind(this)}
                >
                    {options.map((option) => (
                        <MenuItem key={option.link} onClick={this.handleClose.bind(this)}>
                            {option.icon} {option.link}
                        </MenuItem>
                    ))}
                </Menu>

            </div>


        );
    }

}
