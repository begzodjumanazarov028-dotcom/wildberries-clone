export function Drawer({ open, toggleDrawer}) {
    return (
        <>
            {open && <div className="drawer__overlay" onClick={toggleDrawer}></div>}
            <div className={`drawer ${open ? "active" : ""}`}>
            </div>
        </>
    );
}