import './index.css';
import { Button } from "@ryanctruong/ui";
import { Link } from "@ryanctruong/ui";
import { NavLink } from "@ryanctruong/ui";
import { Box } from "@ryanctruong/ui";

import { Home } from "lucide-react";



const App = () => {
    return (
        <div className="min-h-screen flex flex-col gap-8 items-center justify-center">
            <Button variant='primary' size="small" onClick={() => alert("Hello World!")} className="font-work-sans">
                Hello World!
            </Button>

            <Link href="https://www.google.com">Hello World</Link>
            <NavLink active={true} variant="secondary" lucideIcon={Home} label="Hello World" />
            <Box lucideIcon={Home} iconColor={"red"} iconSize={"medium"} label="Hello World">
                <p>This is the content inside the Box component.</p>
            </Box>
        </div>
    )
};

export default App;