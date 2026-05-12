/* eslint-disable jsx-a11y/anchor-is-valid */
import React, {useEffect} from 'react'
import {KTIcon, KTSVG} from '../../../_metronic/helpers'
import {Link} from 'react-router-dom'
import {useLocation} from 'react-router-dom'
import {useWalletView} from "./WalletViewProvider.tsx";
import {useAuth} from "../auth";
import {usePageData} from "../../../_metronic/layout/core";
import {Withdraw} from "../../../partials/modals/account/Withdraw";
import {Deposit} from "../../../partials/modals/account/Deposit";
import {Receive} from "../../../partials/modals/account/Receive";
import {Send} from "../../../partials/modals/account/Send";

const ProfileHeader: React.FC = () => {
  const location = useLocation();
  const {currentPath, currentWallet, currentWalletId, requestWallet} = useWalletView();
  const {manageSend, setManageSend, manageDeposit, setManageDeposit, manageWithdrawal, setManageWithdrawal, manageReceive, setManageReceive} = usePageData();
  const x = useAuth();
  useEffect(()=>{
    window.KTComponents.init()
    window.KTWidgets.init()
  })

  useEffect(()=>{
    requestWallet();
  }, [manageSend, manageDeposit, manageWithdrawal, manageReceive])

  return (
      <>
          <div className='card mb-5 mb-xl-10'>
            <div className='card-body pt-9 pb-0'>
              <div className='d-flex flex-wrap flex-sm-nowrap mb-3'>
                <div className='me-7 mb-4'>
                  <div className='symbol symbol-100px symbol-lg-160px symbol-fixed position-relative'>
                    <img src={currentWallet.photo?currentWallet.photo:'/wallet.svg'} alt={ currentWallet.wallet_name + ' avatar'} />
                    {(currentWallet.verified && currentWallet.active)? <div
                        className='position-absolute translate-middle bottom-0 start-100 mb-6 bg-success rounded-circle border border-4 border-white h-20px w-20px'/>:''}
                  </div>
                </div>

                <div className='flex-grow-1'>
                  <div className='d-flex justify-content-between align-items-start flex-wrap mb-2'>
                    <div className='d-flex flex-column'>
                      <div className='d-flex align-items-center mb-2'>
                        <span id='kt_clipboard_wallet_address_main' className='text-gray-800 text-hover-primary fs-2 fw-bolder me-1'>
                          {currentWallet.wallet_address?currentWallet.wallet_address:currentWallet.wallet_code}
                        </span>
                        <button className="btn btn-sm btn-light" data-kt-clipboard="true" data-clipboard-action="copy" data-clipboard-target={"#kt_clipboard_wallet_address_main"}>
                          <i className="ki-duotone ki-copy fs-2 text-muted"></i>
                          Click to Copy
                        </button>
                        {currentWallet.is_default ? <a href='#'>
                          <KTSVG path='assets/media/icons/duotune/general/gen026.svg'
                                 className='svg-icon-1 svg-icon-primary'/>
                        </a>:''}
                      </div>

                      <div className='d-flex flex-wrap fw-bold fs-6 mb-4 pe-2'>
                        <a href='#'
                            className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'>
                          <KTSVG
                              path='assets/media/icons/duotune/communication/com006.svg'
                              className='svg-icon-4 me-1'
                          />
                          {currentWallet.wallet_type?.code}
                        </a>
                        <a href='#'
                           className='d-flex align-items-center text-gray-400 text-hover-primary mb-2'>
                          <KTSVG
                              path='assets/media/icons/duotune/communication/com011.svg'
                              className='svg-icon-4 me-1'
                          />
                          {currentWallet.wallet_code}
                        </a>
                      </div>
                    </div>
                    <div className="d-flex my-4">
                      {currentWallet.user_id == x.currentUser.id && <button onClick={setManageSend} className="btn btn-sm btn-secondary m-2">
                        <KTIcon iconName='arrow-up-right' className='fs-2' />
                        Send
                      </button>}
                      <button onClick={setManageReceive} className="btn btn-sm btn-secondary m-2">
                        <KTIcon iconName='arrow-down-right' className='fs-2' />
                        Receive
                      </button>
                      {currentWallet.user_id == x.currentUser.id && <button onClick={setManageWithdrawal} className="btn btn-sm btn-primary m-2">
                        <KTIcon iconName='double-right' className='fs-2' />
                        Withdraw
                      </button>}
                      <button onClick={setManageDeposit} className="btn btn-sm btn-secondary m-2">
                        <KTIcon iconName='arrow-down-right' className='fs-2' />
                        Top Up Wallet
                      </button>
                    </div>
                  </div>

                  <div className="d-flex flex-wrap flex-stack">

                    {/*begin::Wrapper*/}
                    <div className="d-flex flex-column flex-grow-1 pe-8">
                      {/*begin::Stats*/}
                      <div className="d-flex flex-wrap">

                        {/*begin::Stat*/}
                        <div className="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3">
                          {/*begin::Number*/}
                          <div className="d-flex align-items-center">
                            <div className="fs-2 fw-bolder counted"
                                 data-kt-countup="true"
                                 data-kt-countup-value={currentWallet.conversions?.wallet_raw_balance}
                                 data-kt-countup-prefix={currentWallet.wallet_type?.symbol}>
                              <span className="fw-bold fs-6 text-gray-500">{currentWallet.conversions?.currency_code} {currentWallet.conversions?.wallet_worth}</span>
                              <br/>
                              {currentWallet.wallet_type?.symbol} {currentWallet.conversions?.wallet_balance}
                            </div>
                          </div>
                          {/*end::Number*/}
                          {/*begin::Label*/}
                          <div className="fw-bold fs-6 text-gray-400">Wallet Balance</div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Stat*/}

                        {/*begin::Stat*/}
                        <div className="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3">
                          {/*begin::Number*/}
                          <div className="d-flex align-items-center">
                            <div className="fs-2 fw-bolder counted"
                                 data-kt-countup="true"
                                 data-kt-countup-value={currentWallet?.conversions?.wallet_raw_ledger_balance}
                                 data-kt-countup-prefix={currentWallet.wallet_type?.symbol}>
                              <span className="fw-bold fs-6 text-gray-500">{currentWallet.conversions?.currency_code} {currentWallet.conversions?.wallet_ledger_balance_worth}</span>
                              <br/>
                              {currentWallet.wallet_type?.symbol} {currentWallet.conversions?.wallet_ledger_balance}
                            </div>
                          </div>
                          {/*end::Number*/}
                          {/*begin::Label*/}
                          <div className="fw-bold fs-6 text-gray-400">Wallet Ledger Balance</div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Stat*/}
                      </div>
                      {/*end::Stats*/}
                    </div>
                    {/*end::Wrapper*/}
                  </div>
                </div>
              </div>
              <div className='d-flex overflow-auto h-55px'>
                <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap'>
                  <li className='nav-item'>
                    <Link className={
                        `nav-link text-active-primary me-6 ` +
                        (location.pathname === currentPath+'/overview' && 'active')
                    }
                          to={currentPath+'/overview'}>
                      Overview
                    </Link>
                  </li>
                  <li className='nav-item'>
                    <Link className={
                        `nav-link text-active-primary me-6 ` +
                        (location.pathname === currentPath+'/transactions' && 'active')}
                          to={currentPath+'/transactions'}>
                      Transactions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        {manageReceive && <Receive currentWalletId={currentWalletId} />}
        {manageSend && <Send currentWalletId={currentWalletId} />}
        {manageWithdrawal && <Withdraw currentWalletId={currentWalletId} />}
        {manageDeposit && <Deposit currentWalletId={currentWalletId} />}
      </>
  )
};

export {ProfileHeader}
