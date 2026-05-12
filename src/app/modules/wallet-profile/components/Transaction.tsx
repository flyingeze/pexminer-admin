import React from 'react'
import {DynamicView} from "../../dynamic-module/dynamic-list/DynamicView";
import {useParams} from "react-router";

type Props = {
    currentWalletId?: string
}

const Transaction: React.FC<Props> = ({currentWalletId}) => {
    const params= useParams();
    return (
        <DynamicView apiPath={'wallets/'+currentWalletId+'/transactions/'+params.transactionId} queryName={'wallet-transaction'} />
    )
};

export {Transaction}
