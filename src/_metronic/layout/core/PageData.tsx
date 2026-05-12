/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-unused-vars */

import {FC, createContext, useContext, useEffect, useState, SetStateAction, Dispatch} from 'react'
import {isNotEmpty, WithChildren} from '../../helpers'
import {useApp} from "../../../layouts/core/QueryResponseProvider.tsx";

export interface PageLink {
  title: string
  path: string
  isActive: boolean
  isSeparator?: boolean
}

export interface PageDataContextModel {
  pageTitle?: string
  setPageTitle: (_title: string) => void
  pageDescription?: string
  setPageDescription: (_description: string) => void
  importFrom?: string
  setImportFrom: (_from: string) => void
  pageBreadcrumbs?: Array<PageLink>
  setPageBreadcrumbs: (_breadcrumbs: Array<PageLink>) => void
  importData?: boolean
  setImportData: () => void,
  manageWallet?: boolean
  setManageWallet: () => void,
  manageWithdrawalAccount?: boolean
  setManageWithdrawalAccount: () => void,
  walletUserId?: string
  errorCode?: string
  setErrorCode: Dispatch<SetStateAction<any>>
  setCurrentPath: Dispatch<SetStateAction<any>>
  setWalletUser: Dispatch<SetStateAction<any>>
  walletWithdrawId?: any
  manageWithdrawal?: boolean
  setManageWithdrawal: () => void,
  manageDeposit?: boolean
  setManageDeposit: () => void,
  manageSend?: boolean
  setManageSend: () => void,
  manageReceive?: boolean
  setManageReceive: () => void,
  setWithdrawWallet: (wallet:any) => void
  currentChatMain?: any
  setCurrentChatMain: (user:any) => void
  userChat?: any
  setUserChat: (user:any) => void
  groupChat?: any
  setGroupChat: (group:any) => void
  newMessage?: any
  setNewMessage: (status:any) => void
  showActivityDrawer?: boolean
  setShowActivityDrawer: (status:any) => void
  showMessageDrawer?: boolean
  setShowMessageDrawer: (status:any) => void
  showUpgradeAccount?: boolean
  setShowUpgradeAccount: (status:any) => void
}

const PageDataContext = createContext<PageDataContextModel>({
  setPageTitle: (_title: string) => {},
  setPageBreadcrumbs: (_breadcrumbs: Array<PageLink>) => {},
  setPageDescription: (_description: string) => {},
  setImportFrom: (_from: string) => {},
  setImportData: () => {},
  setManageWallet: () => {},
  setManageWithdrawalAccount: () => {},
  setWalletUser: (_code: string) => {},
  setManageWithdrawal: () => {},
  setManageDeposit: () => {},
  setManageSend: () => {},
  setManageReceive: () => {},
  setWithdrawWallet: (wallet:any) => {},
  setErrorCode: (_code: string) => {},
  setCurrentPath: (_code: string) => {},
  setCurrentChatMain: (user:any) => {},
  setUserChat: (user:any) => {},
  setGroupChat: (group:any) => {},
  setNewMessage: (status:any) => {},
  setShowActivityDrawer: (status:any) => {},
  setShowMessageDrawer: (status:any) => {},
  setShowUpgradeAccount: (status:any) => {},
})

const PageDataProvider: FC<WithChildren> = ({children}) => {
  const [pageTitle, setPageTitle] = useState<string>('')
  const [pageDescription, setPageDescription] = useState<string>('')
  const [pageBreadcrumbs, setPageBreadcrumbs] = useState<Array<PageLink>>([])
  const [manageWithdrawal, setManageWithdrawal] = useState(false);
  const [manageDeposit, setManageDeposit] = useState(false);
  const [manageSend, setManageSend] = useState(false);
  const [manageReceive, setManageReceive] = useState(false);
  const [walletWithdrawId, setWithdrawWallet] = useState({});
  const [userChat, setUserChat] = useState({});
  const [currentChatMain, setCurrentChatMain] = useState({});
  const [groupChat, setGroupChat] = useState({});
  const [walletUserId, setWalletUser] = useState<string>('');
  const [currentPath, setCurrentPath] = useState<string>('');
  const [importData, setImportData] = useState(false);
  const [manageWallet, setManageWallet] = useState(false);
  const [manageWithdrawalAccount, setManageWithdrawalAccount] = useState(false);
  const [importFrom, setImportFrom] = useState<string>('');
  const [errorCode, setErrorCode] = useState<string>('');
  const [newMessage, setNewMessage] = useState(false);
  const [showActivityDrawer, setShowActivityDrawer] = useState(false);
  const [showMessageDrawer, setShowMessageDrawer] = useState(false);
  const [showUpgradeAccount, setShowUpgradeAccount] = useState(false);
  const {app, requestUserNow} = useApp()

  useEffect(() => {
    if (isNotEmpty(app) && app.app_name){
      document.title = (pageTitle?pageTitle+' - ':'')+app.app_name;
    }
  }, [app, pageTitle]);

  useEffect(()=>{
    requestUserNow();
  }, [showUpgradeAccount])

  const value: {
    pageTitle: string;
    setPageDescription: (value: (((prevState: string) => string) | string)) => void;
    manageDeposit: boolean;
    manageSend: boolean;
    manageReceive: boolean;
    setWithdrawWallet: (value: (((prevState: {}) => {}) | {})) => void;
    errorCode: string;
    importFrom: string;
    importData: boolean;
    manageWallet: boolean;
    manageWithdrawalAccount: boolean;
    currentChatMain: {};
    setCurrentChatMain: (value: (((prevState: {}) => {}) | {})) => void;
    userChat: {};
    setUserChat: (value: (((prevState: {}) => {}) | {})) => void;
    groupChat: {};
    setGroupChat: (value: (((prevState: {}) => {}) | {})) => void;
    walletWithdrawId: {};
    setErrorCode: () => void;
    pageBreadcrumbs: Array<PageLink>;
    manageWithdrawal: boolean;
    setManageDeposit: () => void;
    setManageSend: () => void;
    setManageReceive: () => void;
    walletUserId: string;
    setManageWallet: () => void;
    setManageWithdrawalAccount: () => void;
    setCurrentPath: (value: (((prevState: string) => string) | string)) => void;
    setManageWithdrawal: () => void;
    setPageTitle: (value: (((prevState: string) => string) | string)) => void;
    pageDescription: string;
    setPageBreadcrumbs: (value: (((prevState: Array<PageLink>) => Array<PageLink>) | Array<PageLink>)) => void;
    setImportFrom: (value: (((prevState: string) => string) | string)) => void;
    setImportData: () => void;
    setWalletUser: (value: (((prevState: string) => string) | string)) => void
    newMessage: any;
    setNewMessage: (value: (((prevState: any) => any) | any)) => void;
    showActivityDrawer: boolean;
    setShowActivityDrawer: (value: (((prevState: any) => any) | any)) => void;
    showMessageDrawer: boolean;
    setShowMessageDrawer: (value: (((prevState: any) => any) | any)) => void;
    showUpgradeAccount: boolean;
    setShowUpgradeAccount: (value: (((prevState: any) => any) | any)) => void;
  } = {
    pageTitle,
    setPageTitle,
    pageDescription,
    setPageDescription,
    pageBreadcrumbs,
    setPageBreadcrumbs,
    importData,
    setImportData: ()=>{
      setImportFrom('');
      setImportData(!importData);
    },
    manageWallet,
    setManageWallet: ()=>{
      setManageWallet(!manageWallet);
    },
    manageWithdrawalAccount,
    setManageWithdrawalAccount: ()=>{
      setManageWithdrawalAccount(!manageWithdrawalAccount);
    },
    walletWithdrawId,
    setWithdrawWallet,

    currentChatMain,
    setCurrentChatMain,
    userChat,
    setUserChat,
    groupChat,
    setGroupChat,

    manageWithdrawal,
    setManageWithdrawal: ()=>{
      setManageWithdrawal(!manageWithdrawal);
    },
    manageDeposit,
    setManageDeposit: ()=>{
      setManageDeposit(!manageDeposit);
    },
    manageSend,
    setManageSend: ()=>{
      setManageSend(!manageSend);
    },
    manageReceive,
    setManageReceive: ()=>{
      setManageReceive(!manageReceive);
    },
    errorCode,
    setErrorCode:()=>{},
    setCurrentPath,
    walletUserId,
    setWalletUser,
    importFrom,
    setImportFrom,
    newMessage,
    setNewMessage,
    showActivityDrawer,
    setShowActivityDrawer,
    showMessageDrawer,
    setShowMessageDrawer,
    showUpgradeAccount,
    setShowUpgradeAccount,
  }

  useEffect(()=>{
    setErrorCode('');
  }, [currentPath]);
  return <PageDataContext.Provider value={value}>{children}</PageDataContext.Provider>
}

function usePageData() {
  return useContext(PageDataContext)
}

type Props = {
  description?: string
  breadcrumbs?: Array<PageLink>
}

const PageTitle: FC<Props & WithChildren> = ({children, description, breadcrumbs}) => {
  const {setPageTitle, setPageDescription, setPageBreadcrumbs} = usePageData()
  useEffect(() => {
    if (children && children.toString()) {
      return setPageTitle(children.toString())
    }
    return () => {
      setPageTitle('')
    }
  }, [children])

  useEffect(() => {
    if (description) {
      setPageDescription(description)
    }
    return () => {
      setPageDescription('')
    }
  }, [description])

  useEffect(() => {
    if (breadcrumbs) {
      setPageBreadcrumbs(breadcrumbs)
    }
    return () => {
      setPageBreadcrumbs([])
    }
  }, [breadcrumbs])

  return <></>
}

const PageDescription: FC<WithChildren> = ({children}) => {
  const {setPageDescription} = usePageData()
  useEffect(() => {
    if (children) {
      setPageDescription(children.toString())
    }
    return () => {
      setPageDescription('')
    }
  }, [children])
  return <></>
}

export {PageDescription, PageTitle, PageDataProvider, usePageData}
