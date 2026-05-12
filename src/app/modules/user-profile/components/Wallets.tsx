import React, {useEffect, useState} from 'react'
import {CardWidget} from "../../../pages/dashboard/widgets";
import {getItems, notify} from "../../../../layouts/core/QueryResponseProvider";
import {usePageData} from "../../../../_metronic/layout/core";
import {AddWallet} from "../../../../partials/modals/account/AddWallet";
import {toAbsoluteUrl} from "../../../../_metronic/helpers";
import {ActionButton} from "../../../../partials/buttons/ActionButton";
type Props = {
    currentUserId?: string
}

const Wallets: React.FC<Props> = ({currentUserId}) =>{
    const {manageWallet, setManageWallet, setWalletUser} = usePageData();
    const [isLoading, setLoader] = useState(false);
    const [wallets, setWithdrawalAccounts] = useState([]);

    useEffect(()=>{
        setWalletUser(currentUserId)
    });

    const getWallets = function (){
        setLoader(true);
        getItems('my-wallets/'+currentUserId)
            .then((resp:any)=>{
                resp = Object.keys(resp).map((key:any)=>{
                    return resp[key];
                });
                setWithdrawalAccounts(resp);
                setLoader(false);
            },(resp: any) => {
                setLoader(false);
                notify('error', resp.data?.message)
            });
    };

    const makePrimary = (item:any) =>{

    };

    useEffect(()=>{
        getWallets();
    }, [manageWallet]);

    return (
        <>
            <div className="card mb-5 mb-xl-10">
                {/*begin::Card header*/}
                <div className="card-header">
                    {/*begin::Card title*/}
                    <div className="card-title m-0">
                        <h3 className="fw-bold m-0">Wallets</h3>
                    </div>
                    {/*end::Card title*/}

                    {/*begin::Action*/}
                    <button onClick={setManageWallet} className="btn btn-sm btn-primary align-self-center">Add Wallet</button>
                    {/*end::Action*/}
                </div>
                {/*begin::Card header*/}

                {/*begin::Content*/}
                <div className="card-body mt-10 mb-10 ">
                    <div className="row">
                        {wallets.length>0 && wallets.map((item:any) => {
                            return <CardWidget className={'col-xl-3 mb-5'}
                                               bgColor={(item.is_default? 'bg-primary': 'bg-secondary')}
                                               key={item.id + '_' + item.uid}
                                               title={ item?.wallet_type?.code+' '+item.balance }
                                               description={ item.wallet_address +(item.wallet_address?'':' &nbsp;') }
                                               iconText={ item.wallet_name? item.wallet_name : (item?.wallet_type?.name +'('+item?.wallet_type?.symbol+')')}
                                               textColor={"text-gray-900"}
                                               iconColor={item.is_default? "svg-icon-dark" :"svg-icon-primary"}
                                               quickPath={'/apps/wallets/'+item.uid}
                                               isLoading={isLoading}>
                                {!item.is_default && <div className="mt-5 btn-group float-end" style={{position: "absolute", top: 0,right: "10px"}}>
                                    {/*<ActionButton title={"Delete"}*/}
                                    {/*              className={'btn btn-danger btn-sm'}*/}
                                    {/*              onSuccess={getWallets}*/}
                                    {/*              endpoint={'withdraw-accounts/'+item.id+'/delete'}*/}
                                    {/*              label='Delete'/>*/}
                                    <ActionButton title={"Mark as Default"}
                                                  className={'btn btn-icon btn-icon-primary btn-sm'}
                                                  onSuccess={getWallets}
                                                  endpoint={'wallets/'+item.id+'/make-default'}
                                                  as={'a'}
                                                  iconPath={'/assets/media/icons/duotune/general/gen030.svg'}
                                    />
                                </div>}
                            </CardWidget>;
                        })}

                        {!isLoading && wallets.length < 1 &&<>
                            <div className='text-center px-4 py-15'>
                                <img
                                    src={toAbsoluteUrl('assets/media/illustrations/unitedpalms-1/5.png')}
                                    alt=''
                                    className='mh-100px'
                                />
                            </div>
                            <div className='text-muted fw-bold fs-3 text-center'>
                                No Active Wallet
                            </div>
                        </>}
                    </div>
                </div>
                {/*end::Content*/}
            </div>
            {manageWallet && <AddWallet />}
        </>
    )
};

export {Wallets}
