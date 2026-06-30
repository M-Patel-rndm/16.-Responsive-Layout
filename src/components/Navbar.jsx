import React from 'react';
export default React.memo(function Navbar(){
return <nav className="bg-blue-600 text-white p-4 flex justify-between">
<h1 className="font-bold">Tailwind UI</h1>
<div className="space-x-4"><a>Home</a><a>About</a></div>
</nav>;
});