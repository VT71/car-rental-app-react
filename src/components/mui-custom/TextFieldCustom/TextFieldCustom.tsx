import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';

export default function TextFieldCustom({ type }: { type: string }) {
    switch (type) {
        case 'search-bar':
            return (<TextField
                sx={{
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '20px',
                        '&.Mui-focused': {
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'var(--main-500-color)',
                            },
                        },
                    },
                }}
                slotProps={{
                    input: {
                        startAdornment:
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>,
                    },
                }}
            />);
        default:
            return null;
    }
}