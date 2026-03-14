import { FormControl } from "@mui/material";
import TextFieldCustom from "../mui-custom/TextFieldCustom/TextFieldCustom";

export default function SearchBar() {
    return (
        <FormControl variant="standard">
            <TextFieldCustom type='search-bar' />
        </FormControl>
    );
}