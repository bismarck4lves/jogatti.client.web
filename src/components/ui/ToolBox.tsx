import Box from '@mui/material/Box';
import { PropsWithChildren } from 'react';
import { colors } from 'theme';

function ToolBox({ children }: PropsWithChildren) {
    return (
        <Box sx={{ backgroundColor: colors.bgCard, borderRadius: "12px", overflow: "hidden", mt: 3 }}>
            {children}
        </Box>
    );
}

export default ToolBox;