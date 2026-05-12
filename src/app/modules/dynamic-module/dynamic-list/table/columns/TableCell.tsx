import React, {FC} from 'react'
import {MyTooltip} from "../../components/buttons/MyTooltip";

type Props = {
  value?: any
}

const TableCell: FC<Props> =  ({value}) => {
  if (value?.tooltip && value?.value){
    return (
        <div className='symbol' style={{ marginRight: ((value?.external_link||value?.copy_text)?'4rem':'1rem')}}>
          <MyTooltip content={value.tooltip} placement={'top'}>
            <div>
              <span dangerouslySetInnerHTML={{ __html: value?.value }} /> &nbsp;
            </div>
          </MyTooltip>
          {(value?.external_link||value?.copy_text) && <>
            <div className='position-absolute bottom-0 start-100 rounded-circle h-20px w-20px'>
              {value?.external_link && <MyTooltip content='Open Link' placement={'top'}><a href={value.external_link} target='_blank'><i
                  className="ki-duotone ki-exit-right-corner fs-2">
                <span className="path1"/>
                <span className="path2"/>
              </i>
              </a></MyTooltip>}
              {value?.copy_text && <MyTooltip content='Copy' placement={'top'}><div className='position-absolute translate-middle bottom-0 start-100 rounded-circle h-20px w-20px ms-4'>
                <input type="hidden" readOnly={true} value={value.copy_text} id={'kt_clipboard_'+value.value}/>
                <button className="btn btn-icon btn-sm btn-light" data-kt-clipboard="true" data-clipboard-action="copy" data-clipboard-target={"#kt_clipboard_"+value.value}>
                  <i className="ki-duotone ki-copy fs-2 text-muted"></i>
                </button>
              </div></MyTooltip>
              }
            </div>
          </>
          }
        </div>
    )
  }
  else if (value?.value) {
    return (<div className='symbol' style={{ marginRight: (value?.external_link?'4rem':'1rem')}}>
      <div dangerouslySetInnerHTML={{__html: value?.value}}/>
      {value?.external_link && <div className='position-absolute translate-middle bottom-0 start-100 mb-0 h-20px w-20px ms-4'>
        <a href={value.external_link} target='_blank'><i className="ki-duotone ki-exit-right-corner fs-2">
          <span className="path1" />
          <span className="path2" />
        </i></a>
      </div>
      }
    </div>)
  }
  return (<div dangerouslySetInnerHTML={{__html: typeof value === 'object' ? value?.value :value}}/>)
};

export {TableCell}
