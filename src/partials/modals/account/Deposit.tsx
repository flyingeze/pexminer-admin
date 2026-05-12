/* eslint-disable jsx-a11y/anchor-is-valid */
import React, {FC, useEffect, useRef, useState} from 'react'
import {KTSVG, toAbsoluteUrl} from '../../../_metronic/helpers'
import {StepperComponent} from '../../../_metronic/assets/ts/components'
import {getItems, notify, sendData, useApp} from "../../../layouts/core/QueryResponseProvider";
import {ListLoading} from "../../../app/modules/dynamic-module/dynamic-list/components/loading/ListLoading";
import clsx from "clsx";
import {usePageData} from "../../../_metronic/layout/core";
import {useWalletView} from "../../../app/modules/wallet-profile/WalletViewProvider.tsx";
import {AxiosService} from "../../../app/servicies/axios-service.tsx";

const steps = [
    [
        {
            id: 1,
            name: 'Deposit Detail',
            description: 'Enter Deposit Detail',
        },
        {
            id: 2,
            name: 'Confirm',
        },
        {
            id: 3,
            name: 'Done',
        },
    ]
];

type Props = {
    currentWalletId?:any
}

const Deposit: FC<Props> = ({currentWalletId}) => {
    const stepperRef = useRef<HTMLDivElement | null>(null);
    const stepper = useRef<StepperComponent | null>(null);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [currency] = useState('$');
    const {setManageDeposit}  = usePageData();
    const {currentWallet} = useWalletView();

    const [isLoading, setLoader] = useState(false);
    const [error, setError] = useState('');
    const [accountStep] = useState(steps[0]);
    const [withdrawal_methods, setWithdrawalMethods] = useState([]);
    const [finalNote, setFinalNote] = useState(null);
    const [paymentData, setPaymentData] = useState({}) as any;
    const [value, setInputValue] = useState({});
    const {app_account}  = useApp();

    let tempVal = value as any;

    const onChange = (e:any) =>{
        const { name, value } = e.target;
        setInputValue((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const getWithdrawalAccounts = function (){
        setLoader(true);
        setError('');
        getItems('get-payment-methods').then((resp:any)=>{
            resp = Object.keys(resp).map((key:any)=>{
                return resp[key];
            });
            setWithdrawalMethods(resp);
            setLoader(false);
        },(resp: any) => {
            setError(resp.data?.error??resp.data?.message);
            notify('error', resp.data?.message)
            setLoader(false);
        });
    };

    const getActiveParents = function (){
        if (tempVal.sender_wallet_address) {
            setLoader(true);
            setError('');
            sendData('prepare-purchase', tempVal).then((resp: any) => {
                setPaymentData(resp.result);
                stepper.current?.goNext();
                setLoader(false);
            }, (resp: any) => {
                setError(resp.data?.error??resp.data?.message);
                notify('error', resp.data?.message)
                setLoader(false);
            });
        }else{
            notify('warning', 'Please enter sender wallet address')
        }
    };

    const verifyPayment = (payload: any) => {
        setLoader(true);
        setError('');
        sendData('confirm-purchase', payload)
            .then((resp: any) => {
                setFinalNote(resp.data?.message);
                notify('success', resp.message);
                stepper.current?.goNext();
                setLoader(false);
            }, (resp: any) => {
                setFinalNote(resp.data?.message);
                setError(resp.data?.error??resp.data?.message);
                notify('error', resp.data?.message)
                setLoader(false);
            });
    };
    ////////

    useEffect(()=>{
        getWithdrawalAccounts();
        if (currentWallet.id){
            setInputValue((prev:any) => ({
                ...prev,
                wallet_id: currentWallet.id,
                network_fee: 0,
                sender_wallet_address: "",
                amount: 50,
            }));
        }
    }, [currentWallet]);

    const loadStepper = () => {
        stepper.current = StepperComponent.createInsance(stepperRef.current as HTMLDivElement)
        window.KTComponents.init()
        window.KTWidgets.init()
    };

    const prevStep = () => {
        if (!stepper.current) {
            return
        }
        stepper.current?.goPrev();
    };

    const submitStep = (e:any) => {
        e.preventDefault();
        const inputValue2 = AxiosService.serialize(e.target, tempVal, false);
        if (!stepper.current) {
            return
        }
        if (stepper.current?.currentStepIndex !== stepper.current?.totalStepsNumber) {
            if (stepper.current?.currentStepIndex===1){
                getActiveParents();
            }else if (stepper.current?.currentStepIndex===2){
                verifyPayment(inputValue2);
            }
            else{
                stepper.current?.goNext()
            }
            if (stepper.current?.currentStepIndex){
                setTimeout(()=>{
                    if (stepper.current instanceof StepperComponent) {
                        setCurrentStepIndex(stepper?.current?.currentStepIndex ? stepper.current.currentStepIndex : 0);
                    }
                })
            }
        }
        else {
            stepper.current?.goto(1);
            setManageDeposit()
        }
    };

    useEffect(() => {
        if (!stepperRef.current) {
            return
        }

        loadStepper()
    }, [stepperRef]);

    const generateTransactionHash = (length:number=67, characters = 'abcdefghijklmnopqrstuvwxyz0123456789') =>{
        let val = "";
        for (let i = 0; i < length; i++) {
            val += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        setInputValue((prev:any) => ({
            ...prev,
            transaction_hash: val,
        }));
    }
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
                            <h2>Top-Up { currentWallet?.wallet_type?.name }</h2>
                            <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={setManageDeposit}>
                                <KTSVG path='assets/media/icons/duotune/arrows/arr061.svg' className='svg-icon-1' />
                            </div>
                        </div>
                        <div className='modal-body py-lg-10 px-lg-10'>
                            {error?<div className="alert alert-danger">
                                <p className="mb-0" dangerouslySetInnerHTML={{__html: error}}></p>
                            </div>:''}
                            <div ref={stepperRef} className='stepper stepper-pills stepper-column d-flex flex-column flex-xl-row flex-row-fluid' id='kt_modal_create_app_stepper'>
                                <div className='d-none justify-content-center justify-content-xl-start flex-row-auto w-100 w-xl-300px'>
                                    <div className='stepper-nav ps-lg-10'>
                                        {accountStep.map((step:any, index:any)=>{
                                            return <div key={index} className={clsx('stepper-item', {'current': index===0})} data-kt-stepper-element='nav'>
                                                <div className='stepper-line w-40px' />

                                                <div className='stepper-icon w-40px h-40px'>
                                                    <i className='stepper-check fas fa-check' />
                                                    <span className='stepper-number'>{step.id}</span>
                                                </div>

                                                <div className='stepper-label'>
                                                    <h3 className='stepper-title'>{step.name}</h3>
                                                    {step.description && <div className='stepper-desc'>{step.description}</div>}
                                                </div>
                                            </div>
                                        })}
                                    </div>
                                </div>
                                <div className='flex-row-fluid py-lg-5 px-lg-15'>
                                    <form onSubmit={submitStep} className='form' noValidate id='kt_modal_create_app_form'>
                                        <div className={currentStepIndex<=1 ? 'current':''} data-kt-stepper-element='content'>
                                            <div className='w-100'>
                                                <p className="font-body font-bold text-xs whitespace-pre-wrap"
                                                   style={{marginTop:"0px", marginBottom: "0px", textAlign: "left", color: "rgb(66, 74, 87)"}}>
                                                    Available Wallet balance is: <b>{currentWallet.conversions?.wallet_currency_code} {currentWallet.conversions?.wallet_balance} ({currentWallet.conversions?.wallet_worth} {currentWallet.conversions?.currency_code})</b></p>
                                                <p className="font-body text-xs whitespace-pre-wrap"
                                                   style={{marginTop: "10px", marginBottom: "40px", textAlign: "left", color: "rgb(66, 74, 87)"}}>Use
                                                    the form below to top your wallet instantly.</p>

                                                <div className="form-group col-md-12 mt-4">
                                                    <label className={clsx('form-label fs-6 fw-bold required')}>Amount to Top-Up (in {app_account?.default_currency}):</label>
                                                    <input type="number"
                                                           className={clsx('form-control form-control-solid mb-3 mb-lg-0')}
                                                           name='amount'
                                                           onChange={onChange}
                                                           defaultValue={tempVal.amount}
                                                           autoComplete='off'/>
                                                </div>

                                                <div className="form-group col-md-12 mt-4">
                                                    <label className={clsx('form-label fs-6 fw-bold required')}>Sender Wallet Address:</label>
                                                    <input type="text"
                                                           className={clsx('form-control form-control-solid mb-3 mb-lg-0')}
                                                           name='sender_wallet_address'
                                                           onChange={onChange}
                                                           defaultValue={tempVal.sender_wallet_address}
                                                           autoComplete='off'/>
                                                </div>

                                                <div className="form-group col-md-12 mt-4">
                                                    <label className={clsx('form-label fs-6 fw-bold required')}>Network Fee (in {currentWallet.conversions?.wallet_currency_code}):</label>
                                                    <input type="number"
                                                           className={clsx('form-control form-control-solid mb-3 mb-lg-0')}
                                                           name='network_fee'
                                                           onChange={onChange}
                                                           defaultValue={tempVal.network_fee}
                                                           autoComplete='off'/>
                                                </div>

                                                {/*<div className="form-group col-md-12 mt-4">*/}
                                                {/*    <label className={clsx('form-label fs-6 fw-bold required')}>Select Payment Method:</label>*/}
                                                {/*    <select className={clsx('form-control form-control-solid mb-3 mb-lg-0',)}*/}
                                                {/*            name='payment_method_id'*/}
                                                {/*            required={true}*/}
                                                {/*            onChange={onChange}>*/}
                                                {/*        <option value="">Select Payment Method</option>*/}
                                                {/*        {withdrawal_methods.map((option: any) => {*/}
                                                {/*            return (<option key={'withdrawal_method_' + option.id} value={option.id}>*/}
                                                {/*                {option.display_name}*/}
                                                {/*            </option>)*/}
                                                {/*        })}*/}
                                                {/*    </select>*/}
                                                {/*</div>*/}
                                            </div>
                                        </div>
                                        <div className={currentStepIndex===2 ? 'current':''}  data-kt-stepper-element='content'>
                                            <div className='w-100 text-center'>
                                                <h1 className='fw-bolder text-dark mb-3'>Confirm Order</h1>
                                                <div className="text-left" style={{textAlign:'left'}}>
                                                <table className='table table-bordered'>
                                                    <tbody>
                                                    <tr>
                                                        <td colSpan={2}>
                                                            <h2>You are about to top-up <strong>{ paymentData?.conversion?.coin_amount } { currentWallet?.wallet_type?.code }</strong> for <strong>{ currency }{ paymentData?.conversion?.currency_amount }</strong></h2>
                                                            {/*<h2>You are about to buy <strong>{ paymentData?.conversion?.amount }</strong> { currentWallet?.wallet_type?.code }</h2>*/}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th className='ki-text-align-left'>Payment Method</th>
                                                        <td>{paymentData?.payment_method?.display_name}</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Amount</th>
                                                        <td>{ paymentData?.conversion?.coin_amount } { currentWallet?.wallet_type?.code } ({ paymentData?.conversion?.currency_code } { paymentData?.conversion?.currency_amount })</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Charges</th>
                                                        <td>{ paymentData?.charges?.coin_raw_amount } { paymentData?.charges?.coin_code } ({ paymentData?.charges?.currency_code } { paymentData?.charges?.currency_amount })</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Total</th>
                                                        <td>{ paymentData?.total_conversion?.coin_raw_amount } { paymentData?.total_conversion?.coin_code } ({ paymentData?.total_conversion?.currency_code } { paymentData?.total_conversion?.currency_amount })</td>
                                                    </tr>
                                                    <tr>
                                                        <th>&nbsp;</th>
                                                        <td>&nbsp;</td>
                                                    </tr>
                                                    <tr>
                                                        <th>Your Selected Wallet</th>
                                                        <td>{ currentWallet.wallet_address }</td>
                                                    </tr>
                                                    <tr>
                                                        <th colSpan={2}>
                                                            <div className="alert alert-info">
                                                                {paymentData?.payment_method?.display_message}
                                                                <h2>
                                                                    <strong>Make Payment To</strong>: <strong>{ paymentData?.payment_method?.payment_address }</strong>
                                                                </h2>
                                                            </div>
                                                        </th>
                                                    </tr>
                                                    <tr>
                                                        <th colSpan={2}>Transaction Reference/Hash <span onClick={()=>generateTransactionHash()} className='btn btn-outline-info btn-sm'>Generate</span></th>
                                                    </tr>
                                                    <tr>
                                                        <td colSpan={2}>
                                                            <textarea className={clsx('form-control form-control-solid mb-3 mb-lg-0')}
                                                                   name='transaction_hash'
                                                                   onChange={onChange}
                                                                   defaultValue={tempVal.transaction_hash}
                                                                   autoComplete='off'/>
                                                        </td>
                                                    </tr>
                                                    </tbody>
                                                </table>
                                                </div>
                                            </div>
                                        </div>
                                        <div className={currentStepIndex===3 ? 'current':''}  data-kt-stepper-element='content'>
                                            <div className='w-100 text-center'>
                                                <h1 className='fw-bolder text-dark mb-3'>Done!</h1>

                                                <div className='text-center px-4 py-15'>
                                                    <img src={toAbsoluteUrl('assets/media/illustrations/misc/upgrade.svg')}
                                                         alt='' className='mh-100px'/>
                                                </div>

                                                <div className='text-muted fw-bold fs-3'>
                                                    {finalNote}
                                                </div>
                                            </div>
                                        </div>

                                        <div className='d-flex flex-stack pt-10'>
                                            <div className='me-2'>
                                                <button
                                                    onClick={prevStep}
                                                    disabled={isLoading}
                                                    type='button'
                                                    className='btn btn-lg btn-light-primary me-3'
                                                    data-kt-stepper-action='previous'>
                                                    <KTSVG
                                                        path='assets/media/icons/duotune/arrows/arr063.svg'
                                                        className='svg-icon-4 me-1'
                                                    />
                                                    Back
                                                </button>
                                            </div>

                                            <div>
                                                <button type='submit' disabled={isLoading} className='btn btn-lg btn-primary me-3'>
                                                  <span className='indicator-label'>
                                                    {currentStepIndex<=2 && 'Continue'}
                                                      {currentStepIndex===3 && 'Close'}
                                                      <KTSVG
                                                          path='assets/media/icons/duotune/arrows/arr064.svg'
                                                          className='svg-icon-3 ms-2 me-0'
                                                      />
                                                  </span>
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                    {isLoading && <ListLoading/>}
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

export {Deposit}
