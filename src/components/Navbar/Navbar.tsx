import './Navbar.css';
import SearchBar from '../SearchBar/SearchBar';
import { IconButton, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';
import PersonIcon from '@mui/icons-material/Person';
import IconButtonCustom from '../mui-custom/IconButtonCustom/IconButtonCustom';

export default function Navbar() {
    return (
        <Box
            className="nav-wrapper"
        >
            <Box component="nav">
                <Box className='left-side'>
                    <a className="logo" href="/">
                        <h1>VT Car Rental</h1>
                    </a>
                    <SearchBar />
                </Box>

                <Box className="account-section">
                    <IconButtonCustom type='account-section'>
                        <FavoriteIcon />
                    </IconButtonCustom>
                    <IconButtonCustom type='account-section'>
                        <FavoriteIcon />
                    </IconButtonCustom>
                    <IconButtonCustom type='account-section'>
                        <NotificationsIcon />
                    </IconButtonCustom>
                    <IconButtonCustom type='account-section'>
                        <SettingsIcon />
                    </IconButtonCustom>
                    <IconButtonCustom type='profile'>
                        <PersonIcon />
                    </IconButtonCustom>
                </Box>
            </Box>
        </Box>

    );
}