import React from "react";
import ConfirmDialog from "./ConfirmDiaolg";

function ConfirmDialogList() {
    return(
        <div>
            <ConfirmDialog>내용</ConfirmDialog><br/><br/>
            <ConfirmDialog>방송</ConfirmDialog><br/><br/>
            <ConfirmDialog>게시글</ConfirmDialog><br/><br/>
        </div>
    );
}

export default ConfirmDialogList;