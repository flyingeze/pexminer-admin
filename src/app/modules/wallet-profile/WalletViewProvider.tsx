import {FC, useState, createContext, useContext, Dispatch, SetStateAction, useEffect} from 'react'
import {AxiosService} from "../../servicies/axios-service";
import {WithChildren} from "../../../_metronic/helpers";

type AuthContextProps = {
    currentWalletId: any
    currentWallet: any
    setCurrentWalletId: Dispatch<SetStateAction<any>>
    setCurrentWallet: Dispatch<SetStateAction<any>>
    currentPath: any
    setCurrentPath: Dispatch<SetStateAction<any>>
    requestWallet: () => void
    isSuperAdmin: boolean
    setIsSuperAdmin: Dispatch<SetStateAction<boolean>>
    isAdmin: boolean
    setIsAdmin: Dispatch<SetStateAction<boolean>>
    isLoading: boolean
    setLoading: Dispatch<SetStateAction<boolean>>
}
const initialWalletView = {
    currentWalletId: "",
    currentWallet: {},
    setCurrentWalletId: () => {},
    setCurrentWallet: () => {},
    currentPath: {},
    setCurrentPath: () => {},
    requestWallet: () => {},
    isSuperAdmin: false,
    setIsSuperAdmin: () => {},
    isAdmin: false,
    setIsAdmin: () => {},
    isLoading: false,
    setLoading: () => {},
};

const WalletViewContext = createContext<AuthContextProps>(initialWalletView);
type Props = {
    path: string,
    walletId?: number|string,
}
const WalletViewProvider: FC<Props & WithChildren> = ({children, path, walletId}) => {
    const [currentPath, setCurrentPath] = useState(path);
    const [currentWalletId, setCurrentWalletId] = useState(walletId);
    const [currentWallet, setCurrentWallet] = useState({}) as any;
    const [isSuperAdmin, setIsSuperAdmin] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoading, setLoading] = useState(false);

    const requestWallet = () => {
        setLoading(true);
        AxiosService.getWalletById(walletId).then((resp:any)=>{
            setCurrentWallet(resp.result);
            setLoading(false);
        },(resp)=>{
            setLoading(false);
        });
    };

    useEffect(() => {
        requestWallet();
        // eslint-disable-next-line
    }, [walletId]);

    let value = {
        requestWallet,
        currentWalletId,
        currentWallet,
        setCurrentWallet,
        setCurrentWalletId,
        currentPath,
        setCurrentPath,
        isSuperAdmin,
        setIsSuperAdmin,
        isAdmin,
        setIsAdmin,
        isLoading,
        setLoading,
    };

  return (
    <WalletViewContext.Provider
        value={value}>
      {children}
    </WalletViewContext.Provider>
  )
};

const useWalletView = () => useContext(WalletViewContext);

export {WalletViewProvider, useWalletView}
