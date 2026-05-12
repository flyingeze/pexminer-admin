import React from 'react'

import {MorrisChart} from "../../../components/Chart";
import {useWalletView} from "../WalletViewProvider";

export function Overview() {
    const {currentWalletId} = useWalletView();
    return (
        <>
            {/*begin::Row*/}
            <div className="row g-5 g-xxl-8">
                {/*begin::Col*/}
                <div className="col-xl-12">
                    {/*begin::Charts Widget*/}
                    <MorrisChart className='mb-xl-8' chartHeight={'350px'} data={{
                        path: 'dashboard/wallet-payment-chart/'+currentWalletId
                    }}/>
                </div>
            </div>
            {/**/}
            {/*end::Row*/}
        </>
    )
}
