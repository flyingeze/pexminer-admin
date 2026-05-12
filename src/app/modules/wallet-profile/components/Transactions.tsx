import React from 'react'
import {DynamicList} from "../../dynamic-module/dynamic-list/DynamicList";

type Props = {
    currentWalletId?: string
}

const Transactions: React.FC<Props> = ({currentWalletId}) => {
    return (
        <DynamicList apiPath={'wallets/'+currentWalletId+'/transactions'} queryName={'wallet-transactions'} />
    )
};

export {Transactions}
