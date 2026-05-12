/* eslint-disable jsx-a11y/anchor-is-valid */
import React, {FC} from 'react'

import {useListView} from "../../core/ListViewProvider";
import {MyTooltip} from "./MyTooltip";
import {useQueryResponseXPanel} from "../../core/QueryResponseProvider";

type Props = {
    button: any
}

const QuickPreviewButton: FC<Props> = ({button}) => {
    const {setItemIdForPreview} = useListView();
    const xPanel = useQueryResponseXPanel();

    const openPreviewModal = () => {
        setItemIdForPreview(button.primaryKey)
    };

    return (
        <MyTooltip content={"Quick Preview "+ xPanel.entityName} placement={'top'}>
            <a onClick={openPreviewModal}
               className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1">
                <i className="ki-duotone ki-eye fs-2">
                    <span className="path1" />
                    <span className="path2" />
                    <span className="path3" />
                    <span className="path4" />
                    <span className="path5" />
                </i>
            </a>
        </MyTooltip>
    )
};

export {QuickPreviewButton}
