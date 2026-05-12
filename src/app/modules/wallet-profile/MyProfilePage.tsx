import {Navigate, Routes, Route, Outlet} from 'react-router-dom'
import {Overview} from './components/Overview'
import {ProfileHeader} from './ProfileHeader'
import React, {useEffect, useState} from "react";
import {ErrorsPage} from "../errors/ErrorsPage";
import {WalletViewProvider, useWalletView} from "./WalletViewProvider";
import {routerReplace} from "../dynamic-module/dynamic-list/core/QueryResponseProvider";
import {useParams} from "react-router";
import {useAuth} from "../auth";
import {PageLink, PageTitle} from "../../../_metronic/layout/core";
import {Transactions} from "./components/Transactions.tsx";

const profileBreadCrumbs: Array<PageLink> = [
  {
    title: 'Profile',
    path: '/apps/account/overview',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
];
type Props = {
    path: string,
    base?: string,
    baseTitle?: string,
};
const MyProfilePage  = ({path, base, baseTitle}:Props) => {
    const {currentUser} = useAuth();
    const params= useParams();
    const [baseUrl, setBaseUrl] = useState(base);
    const  {setCurrentPath, currentWallet, setCurrentWalletId} = useWalletView();

    useEffect(()=>{
        setBaseUrl(routerReplace(base, params))
    }, [base, params]);

    path = routerReplace(path, params);

    useEffect(()=>{
        setCurrentPath(path);
    }, [path]);

    useEffect(()=>{
        setCurrentPath('wallets/'+currentWallet.id);
        setCurrentWalletId(currentWallet.id)
    }, []);
    return (<WalletViewProvider path={'/apps/wallets/'+currentWallet.id} walletId={currentWallet.id}>
        <Routes>
            <Route element={
                <>
                    <ProfileHeader/>
                    <Outlet/>
                </>
            }>
                <Route path='/overview' element={<>
                    <PageTitle breadcrumbs={profileBreadCrumbs}>Overview</PageTitle>
                    <Overview/>
                </>}
                />
                <Route path='/transactions/*' element={
                    <>
                        <PageTitle breadcrumbs={profileBreadCrumbs}>Transactions</PageTitle>
                        <Transactions  currentWalletId={currentWallet.id}/>
                    </>
                }
                />
                <Route index element={<Navigate to='overview'/>}/>
                <Route path='*' element={<ErrorsPage />} />
            </Route>
        </Routes>
    </WalletViewProvider>)
};

export default MyProfilePage
