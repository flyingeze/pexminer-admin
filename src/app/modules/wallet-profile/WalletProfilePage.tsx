import {Navigate, Routes, Route, Outlet} from 'react-router-dom'
import {PageLink, PageTitle} from "../../../_metronic/layout/core";
import {Overview} from './components/Overview'
import {ProfileHeader} from './ProfileHeader'
import React, {useEffect, useState} from "react";
import {useParams} from "react-router";
import {routerReplace} from "../dynamic-module/dynamic-list/core/QueryResponseProvider";
import {ErrorsPage} from "../errors/ErrorsPage";
import {WalletViewProvider, useWalletView} from "./WalletViewProvider";
import {Transactions} from "./components/Transactions";
import {Transaction} from "./components/Transaction";

type Props = {
    path: string,
    base?: string,
    baseTitle?: string,
    entityNamePlural: string,
    entityName: string,
    queryName: string,
    walletsBreadcrumbs?: any,
};

const WalletProfilePage = ({path, base, baseTitle, entityName, entityNamePlural, queryName, walletsBreadcrumbs}:Props) => {
    const params= useParams();
    const [baseUrl, setBaseUrl] = useState(base);
    const  {setCurrentPath, currentWallet} = useWalletView();
    useEffect(()=>{
        setBaseUrl(routerReplace(base, params))
    }, [base, params]);
    path = routerReplace(path, params);
    useEffect(()=>{
        setCurrentPath(path);
    }, [path]);

    const profileBreadCrumbs: Array<PageLink> = [
        {
            title: baseTitle?baseTitle: entityName+' Profile',
            path: baseUrl?baseUrl:'/apps/'+path,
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
    return <WalletViewProvider path={'/apps/'+path} walletId={params.walletId}>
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
            <Route path='/transactions' element={
                <>
                    <PageTitle breadcrumbs={profileBreadCrumbs}>Transactions</PageTitle>
                    <Transactions  currentWalletId={params.walletId}/>
                </>
            }
            />
            <Route path='/transactions/:transactionId' element={
                <>
                    <PageTitle breadcrumbs={profileBreadCrumbs}>Transaction Detail</PageTitle>
                    <Transaction  currentWalletId={params.walletId}/>
                </>
            } />
            <Route index element={<Navigate to='overview'/>}/>
            <Route path='*' element={<ErrorsPage />} />
        </Route>
    </Routes>
    </WalletViewProvider>
};

export default WalletProfilePage
