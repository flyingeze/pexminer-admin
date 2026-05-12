/* eslint-disable jsx-a11y/anchor-is-valid */
import React, {FC, useEffect, useRef, useState} from 'react'
import {KTSVG, toAbsoluteUrl} from '../../../_metronic/helpers'
import {StepperComponent} from '../../../_metronic/assets/ts/components'
import {getItems, notify, sendData} from "../../../layouts/core/QueryResponseProvider";
import {ListLoading} from "../../../app/modules/dynamic-module/dynamic-list/components/loading/ListLoading";
import clsx from "clsx";
import {usePageData} from "../../../_metronic/layout/core";
import {AxiosService} from "../../../app/servicies/axios-service";
import {FieldGroup} from "../../../app/modules/dynamic-module/dynamic-list/components/fields/FieldGroup";

const steps = [
    [
        {
            id: 1,
            name: 'Wallet Type',
            description: 'Select Wallet Type',
        },
        {
            id: 2,
            name: 'Wallet Detail',
            description: "Enter Wallet Detail",
        },
        {
            id: 3,
            name: 'Confirm',
        },
    ]
];

const AddWallet: FC = () => {
    const stepperRef = useRef<HTMLDivElement | null>(null);
    const stepper = useRef<StepperComponent | null>(null);
    const {walletUserId, setManageWallet}  = usePageData();

    const [isLoading, setLoader] = useState(false);
    const [error, setError] = useState('');
    const [accountStep, setStep] = useState(steps[0]);
    const [wallet_types, setWalletTypes] = useState([]);
    const [formFieldGroups, setFieldGroups] = useState([]) as any;
    const [value, setInputValue] = useState({});
    let tempVal = value as any;

    const onChange = (e:any) =>{
        if (e.target){
            const {name, value} = e.target;
            setInputValue((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const getWalletTypes = function (){
        setLoader(true);
        setError('');
        getItems('get-wallet-types').then((resp:any)=>{
            resp = Object.keys(resp).map((key:any)=>{
                return resp[key];
            });
            setWalletTypes(resp);
            setLoader(false);
        },(resp: any) => {
            setError(resp.data?.error??resp.data?.message);
            notify('error', resp.data?.message)
            setLoader(false);
        });
    };

    const getActiveParents = function (){
        if (tempVal.wallet_type) {
            let wallet_type = wallet_types.find((x:any)=>x.id == tempVal.wallet_type) as any;
            if (wallet_type){
                let tempfieldGroups:({})[] = [
                    {
                        "name": "aside",
                        "label": "picture",
                        "className": "d-flex flex-column w-100",
                        "children": [
                            {
                                "type": "card",
                                "title": "Wallet Details",
                                "className": "card-flush py-4",
                                "bodyClassName": "pt-0",
                                "toolbar": [
                                    {
                                        "type": "status_indicator",
                                        "name": "page_status_indicator",
                                        "options": [
                                            "bg-success",
                                            "bg-warning"
                                        ]
                                    }
                                ],
                                "fields": [
                                    {
                                        "name": "mode",
                                        "type": "select2",
                                        "hint": "Set wallet mode.",
                                        "options": [
                                            "New Wallet",
                                            "Import",
                                        ],
                                        "default": "1",
                                        "indicator": "page_status_indicator",
                                        "toHide": [
                                            [
                                                "wallet_address",
                                                "wallet_phrase",
                                            ],
                                            [],
                                        ],
                                        "toShow": [
                                            [],
                                            [
                                                "wallet_address",
                                                "wallet_phrase",
                                            ],
                                        ],
                                        "attributes": {
                                            "placeholder": "Status"
                                        },
                                        "wrapperAttributes": {
                                            "className": "form-group col-md-12"
                                        }
                                    },
                                    {
                                        "name": "wallet_name",
                                        "label": "Wallet Name",
                                        "type": "text",
                                        "show_detail": true,
                                        "is_required": true,
                                        "wrapperAttributes": {
                                            "className": "form-group col-md-12 mt-4"
                                        }
                                    },
                                    {
                                        "name": "wallet_address",
                                        "label": "Wallet Address",
                                        "type": "text",
                                        "show_detail": true,
                                        "is_required": true,
                                        "wrapperAttributes": {
                                            "className": "form-group col-md-12 mt-4"
                                        }
                                    },
                                    {
                                        "name": "wallet_phrase",
                                        "label": "Wallet Phrase",
                                        "type": "textarea",
                                        "show_detail": true,
                                        "is_required": true,
                                        "wrapperAttributes": {
                                            "className": "form-group col-md-12 mt-4"
                                        }
                                    }
                                ]
                            }
                        ]
                    }
                ];
                setFieldGroups(tempfieldGroups);
                stepper.current?.goNext()
            }
        }else{
            notify('warning', 'Please select a wallet type')
        }
    };

    const storeAccount = (inputValue2:any) => {
        setLoader(true);
        setError('');
        sendData('save-wallet', inputValue2).then((resp: any) => {
            stepper.current?.goNext();
            notify('success', resp.message)
            setLoader(false);
        }, (resp: any) => {
            setError(resp.data?.error??resp.data?.message);
            notify('error', resp.data?.message)
            setLoader(false);
        })
    };

    useEffect(()=>{
        getWalletTypes();
        if (walletUserId){
            setInputValue((prev) => ({
                ...prev,
                user_id: walletUserId,
            }));
        }
    }, [walletUserId]);

    const loadStepper = () => {
        stepper.current = StepperComponent.createInsance(stepperRef.current as HTMLDivElement)
    };

    const prevStep = () => {
        if (!stepper.current) {
            return
        }
        stepper.current?.goPrev();
    };

    const submitStep = (e:any) => {
        e.preventDefault();
        if (!stepper.current) {
            return
        }
        const inputValue2 = AxiosService.serialize(e.target, tempVal, false);
        if (stepper.current?.currentStepIndex !== stepper.current?.totalStepsNumber) {
            if (stepper.current?.currentStepIndex===1){
                getActiveParents();
            }
            else if (stepper.current?.currentStepIndex===2){
                storeAccount(inputValue2);
            }
            else{
                stepper.current?.goNext()
            }
        } else {
            stepper.current?.goto(1);
            setManageWallet()
        }
    };

    useEffect(() => {
        if (!stepperRef.current) {
            return
        }
        loadStepper()
    }, [stepperRef]);

    useEffect(() => {
        window.KTComponents.init()
        window.KTWidgets.init()
    }, [formFieldGroups]);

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
                            <h2>Create/Import Wallet</h2>
                            <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={setManageWallet}>
                                <KTSVG path='assets/media/icons/duotune/arrows/arr061.svg' className='svg-icon-1' />
                            </div>
                        </div>
                        <div className='modal-body py-lg-10 px-lg-10'>
                            {error?<div className="alert alert-danger">
                                <p className="mb-0" dangerouslySetInnerHTML={{__html: error}}></p>
                            </div>:''}
                            <div ref={stepperRef} className='stepper stepper-pills stepper-column d-flex flex-column flex-xl-row flex-row-fluid' id='kt_modal_create_app_stepper'>
                                <div className='d-flex justify-content-center justify-content-xl-start flex-row-auto w-100 w-xl-300px'>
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

                                        <div className='current' data-kt-stepper-element='content'>
                                            <div className='w-100'>
                                                <div className='fv-row'>
                                                    <label className='d-flex align-items-center fs-5 fw-bold mb-4'>
                                                        <span className='required'>Select Wallet Type</span>
                                                        <i className='fas fa-exclamation-circle ms-2 fs-7'
                                                           data-bs-toggle='tooltip'
                                                           title='Specify your apps framework' />
                                                    </label>

                                                    {wallet_types.map((option: any) => {
                                                        return (<label key={'wallet_type_'+option.id} className='d-flex flex-stack cursor-pointer mb-5'>
                                                            <span className='d-flex align-items-center me-2'>
                                                              <span className='symbol symbol-50px me-6'>
                                                                <span className='symbol-label'>
                                                                  <span className='fs-2x' dangerouslySetInnerHTML={{__html:option.symbol}} />
                                                                </span>
                                                              </span>

                                                              <span className='d-flex flex-column'>
                                                                <span className='fw-bolder fs-6'>{option.name}</span>
                                                              </span>
                                                            </span>
                                                            <span className='form-check form-check-custom form-check-solid'>
                                                              <input className='form-check-input' type='radio'
                                                                     name='wallet_type' value={option.id}
                                                                     onChange={onChange} />
                                                            </span>
                                                        </label>)
                                                    })}
                                                    {wallet_types.length < 1 &&<>
                                                        <div className='text-center px-4 py-15'>
                                                            <img
                                                                src={toAbsoluteUrl('assets/media/illustrations/unitedpalms-1/5.png')}
                                                                alt=''
                                                                className='mh-100px'
                                                            />
                                                        </div>
                                                        <div className='text-muted fw-bold fs-3 text-center'>
                                                            No Active Wallet Type
                                                        </div>
                                                    </>}
                                                </div>
                                            </div>
                                        </div>

                                        <div data-kt-stepper-element='content' style={{overflowX: 'hidden',overflowY: 'visible'}}>
                                            <div className='w-100'>
                                                <div className="row">
                                                {formFieldGroups.map((formField: any, i:any) => {
                                                    return <FieldGroup key={formField.name + '_' + i} group={formField} isModal={true}/>
                                                })}
                                                </div>
                                            </div>
                                        </div>

                                        <div data-kt-stepper-element='content'>
                                            <div className='w-100 text-center'>
                                                <h1 className='fw-bolder text-dark mb-3'>Done!</h1>

                                                <div className='text-center px-4 py-15'>
                                                    <img src={toAbsoluteUrl('assets/media/illustrations/misc/upgrade.svg')} alt='' className='mh-100px'/>
                                                </div>

                                                <div className='text-muted fw-bold fs-3'>
                                                    Wallet Created Successfully!!!
                                                </div>
                                            </div>
                                        </div>

                                        <div className='d-flex flex-stack pt-10'>
                                            <div className='me-2'>
                                                <button
                                                    onClick={prevStep}
                                                    type='button'
                                                    className='btn btn-lg btn-light-primary me-3'
                                                    data-kt-stepper-action='previous'
                                                >
                                                    <KTSVG path='assets/media/icons/duotune/arrows/arr063.svg'
                                                        className='svg-icon-4 me-1' />
                                                    Back
                                                </button>
                                            </div>

                                            <div>
                                                <button type='submit' className='btn btn-lg btn-primary me-3'>
                                                  <span className='indicator-label'>
                                                    {stepper.current?.currentStepIndex !== stepper.current?.totalStepsNumber! - 1 && stepper.current?.currentStepIndex !== stepper.current?.totalStepsNumber && 'Continue'}
                                                      {stepper.current?.currentStepIndex === stepper.current?.totalStepsNumber! - 1 && 'Next'}
                                                      {stepper.current?.currentStepIndex === stepper.current?.totalStepsNumber! && 'Close'}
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

export {AddWallet}
