import React from 'react';
const cards=[1,2,3,4,5,6];
export default React.memo(function CardGrid(){
return <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
{cards.map(i=><div key={i} className="border rounded-lg p-4 shadow"><h3>Card {i}</h3><p>Content</p></div>)}
</div>;
});