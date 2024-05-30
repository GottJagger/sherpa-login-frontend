import React from 'react';
import '../../css/newUsers.css';

function NewUsers({ active, desactivated }: any) {
  return (
    <div className={active ? 'App__initialPageClient__contOptionsUser__content__showUser__newUsers__active'
      : 'App__initialPageClient__contOptionsUser__content__showUser__newUsers'} onClick={(e) => {
        const target = e.target as HTMLTextAreaElement;
        target.className == 'App__initialPageClient__contOptionsUser__content__showUser__newUsers__active' ? desactivated() : null
      }}>
      <div className='App__initialPageClient__contOptionsUser__content__showUser__newUsers__contInpNewUser'>

      </div>
    </div>
  );
}

export default NewUsers;