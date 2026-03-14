import { IconButton } from '@mui/material';

export default function IconButtonCustom({ children, type }: { children: React.ReactNode, type?: 'account-section' | 'profile' }) {
  switch (type) {
    case 'account-section':
      return (<IconButton aria-label="favorites"
        sx={{ border: '1px solid #ECF1F8' }}>
        {children}
      </IconButton>);
    case 'profile':
      return (<IconButton aria-label="profile"
        sx={{ backgroundColor: 'var(--main-100-color)' }}>
        {children}
      </IconButton>);
    default:
      return null;
  }
};