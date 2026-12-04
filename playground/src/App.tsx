import './index.css';
import { Button } from "@ryanctruong/ui";

const App = () => {
    return (
        <div className="min-h-screen flex flex-col gap-8 items-center justify-center">
            <Button variant='primary' size="small" onClick={() =>  alert("Hello World!")} className="font-work-sans">
                Hello World!
            </Button>
        </div>
    )
};

export default App;