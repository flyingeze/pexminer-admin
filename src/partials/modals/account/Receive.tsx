/* eslint-disable jsx-a11y/anchor-is-valid */
import React, {FC, useEffect, useRef} from 'react'
import {KTIcon, KTSVG, toAbsoluteUrl} from '../../../_metronic/helpers'
import QRCode from 'react-qr-code';
import {usePageData} from "../../../_metronic/layout/core";
import {useWalletView} from "../../../app/modules/wallet-profile/WalletViewProvider.tsx";

type Props = {
    currentWalletId?: string
}

const Receive: FC<Props> = ({currentWalletId}) => {
    const stepperRef = useRef<HTMLDivElement | null>(null);
    const {currentWallet} = useWalletView();
    const {setManageReceive}  = usePageData();
    useEffect(()=>{
        window.KTComponents.init()
        window.KTWidgets.init()
    })
    return ( <>
            <div className='modal fade show d-block'
                 id='kt_modal_create_schedule'
                 role='dialog'
                 tabIndex={-1}
                 aria-modal='true'>
                <style dangerouslySetInnerHTML={{__html:'.stepper [data-kt-stepper-element=content].current, .stepper [data-kt-stepper-element=info].current {\n' +
                        '        display: flex;  min-height: 50vh;max-height: 60vh; overflow-x:scroll;}'}}>
                </style>
                <div className='modal-dialog modal-dialog-centered mw-900px'>
                    <div className='modal-content'>
                        <div className='modal-header'>
                            <h2>Receive {currentWallet.wallet_type.name} <KTIcon iconName='arrow-down-right' iconType='solid' className='fs-2' /></h2>
                            <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={setManageReceive}>
                                <KTSVG path='assets/media/icons/duotune/arrows/arr061.svg' className='svg-icon-1' />
                            </div>
                        </div>
                        <div className='modal-body py-lg-10 px-lg-10'>
                            <div ref={stepperRef} className='stepper stepper-pills stepper-column d-flex flex-column flex-xl-row flex-row-fluid' id='kt_modal_create_app_stepper'>
                                <div className='flex-row-fluid py-lg-5 px-lg-15'>
                                    <div>
                                        <div className='w-100 text-center'>
                                            <h1 className='fw-bolder text-dark mb-3'>{currentWallet.wallet_type.name} Wallet Address!</h1>

                                            <div className="row justify-content-center">
                                                <div className='col-md-6'>
                                                    <div className="input-group">
                                                        <input id="kt_clipboard_wallet_address" readOnly={true} type="text" className="form-control form-control-sm" placeholder={currentWallet.wallet_address} value={currentWallet.wallet_address} />
                                                        <button className="btn btn-sm btn-light" data-kt-clipboard="true" data-clipboard-action="copy" data-clipboard-target={"#kt_clipboard_wallet_address"}>
                                                            <i className="ki-duotone ki-copy fs-2 text-muted"></i>
                                                            Copy Wallet Address
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className='text-center px-4 py-15'>
                                                <QRCode value={currentWallet.wallet_address} />
                                            </div>

                                            <div className='text-muted fw-bold fs-3'>
                                                Scan QR Code
                                            </div>
                                        </div>
                                    </div>
                                    <div className='d-flex flex-stack pt-10 justify-content-center'>
                                        <div className='me-2 text-center'>
                                            <button onClick={setManageReceive} type='button'
                                                className='btn btn-lg btn-light-primary me-3'>
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* begin::Modal Backdrop */}
            <div className='modal-backdrop fade show' />
            {/* end::Modal Backdrop */}
        </>
    )
};

export {Receive}
