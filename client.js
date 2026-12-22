function BezierFabric(cp1x, cp1y, cp2x, cp2y, x, y){
    
    this.cp1x = cp1x;
    this.cp1y = cp1y;
    this.cp2x = cp2x;
    this.cp2y = cp2y;
    this.x = x;
    this.y = y;
    
}

function ArcFabric(rx, ry, x_axis_rotation, large_arc_flag, sweep_flag, x, y){
 
    this.rx = rx;
    this.ry = ry;
    this.x_axis_rotation = x_axis_rotation;
    this.large_arc_flag = large_arc_flag;
    this.sweep_flag = sweep_flag;
    this.x = x;
    this.y = y;
    
}

function isarg(ch){

    if( (ch.charCodeAt(0) >= '0'.charCodeAt(0) && ch.charCodeAt(0) <= '9'.charCodeAt(0)) || ch=='.' || ch=='-'){

        return true;
    }

    return false;
}

function iscmd(ch){
    
    if(ch == 'C'){
        return 'C';
    }
    if(ch == 'c'){
        return 'c';
    }
    if(ch == 'A'){
        return 'A';
    }
    if(ch == 'a'){
        return 'a';
    }
    if(ch == 'M'){
        return 'M';
    }    
    if(ch == 'm'){
        return 'm';
    }
    if(ch == 'L'){
        return 'L';
    }
    if(ch == 'l'){
        return 'l';
    }
    if(ch == 'H'){
        return 'H';
    }
    if(ch == 'h'){
        return 'h';
    }
    if(ch == 'V'){
        return 'V';
    }
    if(ch == 'v'){
        return 'v';
    }
    if(ch == 'Z'){
        return 'Z';
    }
    if(ch=='z'){
        return 'z';
    }

    return false;

}

function azchar(ch){

    if(( ch.charCodeAt(0) >= 'a'.charCodeAt(0) && ch.charCodeAt(0) <= 'z'.charCodeAt(0) ) || ( ch.charCodeAt(0) >= 'A'.charCodeAt(0) && ch.charCodeAt(0) <= 'Z'.charCodeAt(0) ) ){
        return true;
    }

    return false;
}

function parse_d(str){

    let i = 0;
    let cmd = '';

    let cpx = 0;
    let cpy = 0;

    let ix = 0;
    let iy =0;

    let points = [];

    while(true){

        let curcmd = iscmd(str[i]);

        if(curcmd!=false){
            cmd = curcmd; // zapisuje znak komendy który jest widoczny w następnej iteracji
                          // jeśli kolejny znak również jest komendy to nadpisuje

            if(cmd=='Z' || cmd == 'z'){

                cpx = ix;
                cpy = iy;
                
                points[points.length-1].push({x: cpx, y: cpy})

            }

            i++;
            continue;
        }

        // kursor znajduje się teraz za znakiem komendy

        let args = [];

        while(true){

            if(i==str.length || iscmd(str[i])!=false){
                break;
            }

            let arg = "";
            
            while(true){

                if(i==str.length){
                    break;
                }

                if( !(str[i]=='-' && arg.length>0) && isarg(str[i])){
                    arg+=str[i];
                    i++;
                }
                else{
                    break;
                }
            }

            if(arg.length>0){
                // skończył przetwarzać argument, kursor znajduje się za nim
                args.push(parseFloat(arg));
            }
            else{
                i++;
            }

            //zakończył przetwarzanie argumentu, kursor znajduje się teraz na pierwszej pozycji za argumentem
        }

        //kursor wskazuje na znak nowej komendy
        
        if(cmd=='C'){
            
            points[points.length-1].push( new BezierFabric(args[0], args[1], args[2], args[3], args[4], args[5]) );
            
            cpx = args[4];
            cpy = args[5];
            
            for(let i = 6; i<args.length; i+= 6){
                
                points[points.length-1].push( new BezierFabric(args[i+0], args[i+1], args[i+2], args[i+3], args[i+4], args[i+5]) );
                
                cpx = args[i+4];
                cpy = args[i+5];
            }
            
        }
        
        if(cmd=='c'){
            
            points[points.length-1].push( new BezierFabric(cpx+args[0], cpy+args[1], cpx+args[2], cpy+args[3], cpx+args[4], cpy+args[5]) );
            
            cpx = cpx+args[4];
            cpy = cpy+args[5];
            
            for(let i = 6; i<args.length; i+= 6){
                
                points[points.length-1].push( new BezierFabric(cpx+args[i], cpy+args[i+1], cpx+args[i+2], cpy+args[i+3], cpx+args[i+4], cpy+args[i+5]) );
                
                cpx = cpx+args[i+4];
                cpy = cpy+args[i+5];
            
            }
            
        }
        
        if(cmd=='A'){
        
            points[points.length-1].push( new ArcFabric(args[0], args[1], args[2], args[3], args[4], args[5], args[6]) );
            
            cpx = args[5];
            cpy = args[6];
            
        }
        
        if(cmd=='a'){
            
            points[points.length-1].push( new ArcFabric(args[0], args[1], args[2], args[3], args[4], cpx+args[5], cpy+args[6]) );
            
            cpx = cpx + args[5];
            cpy = cpy + args[6];
            
        }
        
        if(cmd=='M'){

            points.push([]);

            cpx = args[0];
            cpy = args[1];
            ix = args[0];
            iy = args[1];

            points[points.length-1].push({x: cpx, y: cpy})

            for(let i=2;i<args.length;i+=2){
                cpx = args[i];
                cpy = args[i+1];
                points[points.length-1].push({x: cpx, y: cpy});
            }

        }

        if(cmd=='m'){

            let init = false;
            if(points.length==0){
                init = true;
            }

            points.push([]);

            if(init==false){

                cpx = cpx + args[0];
                cpy = cpy + args[1];

                ix = cpx + args[0];
                iy = cpy + args[1];

            }
            if(init == true){

                cpx = args[0];
                cpy = args[1];

                ix = cpx;
                iy = cpy;
            }

            points[points.length-1].push({x: cpx, y: cpy})

            for(let i=2;i<args.length;i+=2){
                cpx = cpx + args[i];
                cpy = cpy + args[i+1];
                points[points.length-1].push({x: cpx, y: cpy});
            }


        }

        if(cmd=='L'){

            cpx = args[0];
            cpy = args[1];
            
            points[points.length-1].push({x: cpx, y: cpy})

            for(let i=2;i<args.length;i+=2){
                cpx = args[i];
                cpy = args[i+1];
                points[points.length-1].push({x: cpx, y: cpy});
            }
        }

        if(cmd=='l'){

            cpx = cpx + args[0];
            cpy = cpy + args[1];

            points[points.length-1].push({x: cpx, y: cpy})

            for(let i=2;i<args.length;i+=2){
                cpx = cpx + args[i];
                cpy = cpy + args[i+1];
                points[points.length-1].push({x: cpx, y: cpy});
            }

        }

        if(cmd=='H'){

            cpx = args[0];

            points[points.length-1].push({x: cpx, y: cpy});

            for(let i=2;i<args.length;i++){
                cpx = args[i];
                points[points.length-1].push({x: cpx, y: cpy});
            }

        }

        if(cmd=='h'){
            
            cpx = cpx + args[0];
            points[points.length-1].push({x: cpx, y: cpy});

            for(let i=2;i<args.length;i++){
                cpx = cpx + args[i];
                points[points.length-1].push({x: cpx, y: cpy});
            }


        }

        if(cmd=='V'){

            cpy = args[0];

            points[points.length-1].push({x: cpx, y: cpy});

            for(let i=2;i<args.length;i++){
                cpy = args[i];
                points[points.length-1].push({x: cpx, y: cpy});
            }

        }

        if(cmd=='v'){

            cpy = cpy + args[0];
            points[points.length-1].push({x: cpx, y: cpy});

            for(let i=2;i<args.length;i++){
                cpy = cpy + args[i];
                points[points.length-1].push({x: cpx, y: cpy});
            }

        }

        if(i==str.length){
            break;
        }

    }

    return points;
}

let ctx;
function drawpoints(points, vec, color){

    ctx.beginPath();

    for(let i=0;i<points.length;i++){

        for(let j=0;j<points[i].length;j++){
            
            if(points[i][j] instanceof BezierFabric){
            
                ctx.bezierCurveTo(points[i][j].cp1x+vec.x, points[i][j].cp1y+vec.y, points[i][j].cp2x+vec.x, points[i][j].cp2y+vec.y, points[i][j].x+vec.x, points[i][j].y+vec.y);
                
            }
            
            if(points[i][j] instanceof ArcFabric){
            
                
                
            }
            
            else{
            
                if(j==0){
                    ctx.moveTo(points[i][j].x+vec.x, points[i][j].y+vec.y);
                }
                else{
                    ctx.lineTo(points[i][j].x+vec.x, points[i][j].y+vec.y);
                }
            
            }

        }

    }

    ctx.stroke();
    if(color=="W"){
        ctx.fillStyle="rgb(216, 216, 216)";
    }
    else if(color=="B"){
        ctx.fillStyle="black";
    }
    
    ctx.fill();

}

function Node(parent){
    this.parent = parent;
    this.childs = [];
}

let i = 0;

function parseNode(str, parent){

    let curNode = new Node(parent);

    let tagName = "";

    while(true){

        if(str[i]=='<'){
            i++;
            break;
        }

        i++;
    }

    while(true){

        if(azchar(str[i])==false){
            break;
        }

        tagName += str[i];

        i++;
    }

    curNode.tagName = tagName;
    
    let attributes = [];

    while(true){

        if(azchar(str[i]) == true){

            let keyName = "";

            while(true){

                if(str[i]=='='){
                    break;
                }

                keyName +=str[i];

                i++;
            }

            i+=2;

            let valName = "";

            while(true){

                if(str[i]=='"'){
                    break;
                }

                valName += str[i];
                i++;
            }

            attributes.push({
                k: keyName,
                v: valName
            })
        }

        if((str[i]=='/' && str[i+1]=='>')){
            break;
        }

        if(str[i]=='>'){
            break;
        }

        i++;
    }

    curNode.attributes = attributes;

    if((str[i]=='/' && str[i+1]=='>')){
        return curNode;
    }

    while(true){

        if(str[i]=='<' && str[i+1]=='/'){
            return curNode;    
        }
        else if(str[i]=='<'){
            let child = parseNode(str,curNode);
            curNode.childs.push(child);
        }

        i++;
    }

    return curNode;
}


function parseXML(str){

    let currentNode = new Node(null);
    
    return parseNode(str,i,currentNode)

}

function lookupSVG(root, tagname, key, val){

    let i = 0;
    let que = [];

    que.push(root);

    while(i<que.length){

        if(que[i].tagName==tagname){

            for(let k=0; k<que[i].attributes.length;k++){

                if(que[i].attributes[k].k == key && que[i].attributes[k].v == val){
                    return que[i];
                }

            }

        }

        for(let j=0;j<que[i].childs.length;j++){

            que.push(que[i].childs[j])

        }

        i++;

    }

    return null;
}

let SVGNode = null;

function drawElement(element, vec={x: 0, y: 0}){
    
    for(let i=0;i<element.layerNode.childs.length;i++){
        
        if(element.layerNode.childs[i].tagName=="path"){
            
            for(let j=0;j<element.layerNode.childs[i].attributes.length;j++){
            
                if(element.layerNode.childs[i].attributes[j].k == "d"){
                    let points = parse_d(element.layerNode.childs[i].attributes[j].v);
                    drawpoints(points, {x: -element.ptcenter.x + element.posx + vec.x, y: -element.ptcenter.y + element.posy + vec.y}, element.color);
                }
                
            }
            
        }
        
    }
    
}

function resolvecenter(element){

    let g = element.layerNode;
    let ptcenternode = null;
    
    for(let i=0;i<g.childs.length;i++){

        if(g.childs[i].tagName=="circle"){

            for(let j=0;j<g.childs[i].attributes.length;j++){

                if(g.childs[i].attributes[j].k == 'ptcenter' && g.childs[i].attributes[j].v == 'true'){

                    ptcenternode = g.childs[i];                

                }

            }

        }

    }
    
    let x,y;

    for(let i=0;i<ptcenternode.attributes.length;i++){

        if(ptcenternode.attributes[i].k == 'cx'){
            x = parseFloat(ptcenternode.attributes[i].v);
        }
        
        if(ptcenternode.attributes[i].k == 'cy'){
            y = parseFloat(ptcenternode.attributes[i].v);
        }
    }
    
    return {x,y};
}


let boardFieldsObj = {
};

function killFigure(figure){
    let k = -1;
    for(let i=0;i<figures.length;i++){
        if(figure==figures[i]){
            k = i;
        }
    }
    if(k!=-1){
        figures.splice(k,1);
    }
    
    figure.field.figure=null;
    
}

function isLegalMove(figure,field){
    
    console.log(figure);
    console.log(field);
    
    if(figure instanceof Pawn){
        
        let col = figure.field[0];
        let row = figure.field[1];
        
        if(figure.dir=="T"){
            
            let islegaljump = false;
            
            if(row == parseInt(2)){
                islegaljump = true;
            }
            
            if(field.coord[0] == col){    
                
                if( (parseInt(field.coord[1]) == parseInt(row)+1) || (islegaljump==true && parseInt(field.coord[1]) == parseInt(row)+2)){
                    
                    if(parseInt(field.coord[1]) == parseInt(row)+1 && boardFieldsObj[col+parseInt(parseInt(row)+1)].figure == null){
                        return true;
                    }
                    
                    if(parseInt(field.coord[1]) == parseInt(row)+2 && boardFieldsObj[col+parseInt(parseInt(row)+2)].figure == null && boardFieldsObj[col+parseInt(parseInt(row)+1)].figure == null) {
                        return true;
                    }
                    
                }
                
            }
            if( parseInt(field.coord[1]) == parseInt(row)+1 && (String.fromCharCode(col.charCodeAt(0)+1) == field.coord[0] || String.fromCharCode(col.charCodeAt(0)-1) == field.coord[0])){
                
                if(field.figure!=null && field.figure.color != figure.color){
                    
                    killFigure(field.figure);
                    
                    return true;
                }
                
            }
            
        }
        
        if(figure.dir=="D"){
        
            let islegaljump = false;
            
            if(row == parseInt(7)){
                islegaljump = true;
            }
            
            if(field.coord[0] == col){    
                
                if( (parseInt(field.coord[1]) == parseInt(row)-1) || (islegaljump==true && parseInt(field.coord[1]) == parseInt(row)-2)){
                    
                    if(parseInt(field.coord[1]) == parseInt(row)-1 && boardFieldsObj[col+parseInt(parseInt(row)-1)].figure == null){
                        return true;
                    }
                    
                    if(parseInt(field.coord[1]) == parseInt(row)-2 && boardFieldsObj[col+parseInt(parseInt(row)-2)].figure == null && boardFieldsObj[col+parseInt(parseInt(row)-1)].figure == null) {
                        return true;
                    }
                    
                }
                
            }
            if( parseInt(field.coord[1]) == parseInt(row)-1 && (String.fromCharCode(col.charCodeAt(0)+1) == field.coord[0] || String.fromCharCode(col.charCodeAt(0)-1) == field.coord[0])){
                
                if(field.figure!=null && field.figure.color != figure.color){
                    
                    killFigure(field.figure);
                    
                    return true;
                }
                
            }
            
        }
        
    }
    
    if(figure instanceof Rock){
        
        let col = figure.field[0];
        let row = figure.field[1];
        
        if(field.coord[0] == col){
            
            let step;
            
            let row_ = parseInt(field.coord[1]);
            
            if(row_<parseInt(row)){
                step = -1;
            }
            else{
                step = 1;
            }
            
            row = parseInt(row)+step;
            
            let ok = true;
            
            while(row!=row_){
                
                console.log(col+row);
                
                if(boardFieldsObj[col+row].figure != null){
                    ok = false;
                    break;
                }
                
                row+=step;
            }
            
            if(ok==true && boardFieldsObj[col+row].figure != null){
                
                if(boardFieldsObj[col+row].figure.color != figure.color){
                    
                    killFigure(boardFieldsObj[col+row].figure);
                    
                }
                else{
                    ok = false;
                }
            
            }
            
            if(ok==true){
                return true;
            }
            
        }
        
        if(field.coord[1] == row){
            
            let step;
            
            if(col.charCodeAt(0)>field.coord[0].charCodeAt(0)){
                step=-1;
            }
            else{
                step=1;
            }
            
            col = String.fromCharCode( col.charCodeAt(0)+step );
            
            let ok = true;
            
            while(field.coord[0] != col){
                
                if(boardFieldsObj[col+row].figure != null){
                    ok = false;
                    break;
                }
                
                col = String.fromCharCode( col.charCodeAt(0)+step );
            }
            
            if(ok==true && boardFieldsObj[col+row].figure != null){
                
                if(boardFieldsObj[col+row].figure.color != figure.color){
                    
                    killFigure(boardFieldsObj[col+row].figure);
                    
                }
                else{
                    ok = false;
                }
                
            }
            
            if(ok==true){
                return true;
            }
            
        }
        
    }
    
    if(figure instanceof Bioshop){
        
        let col = figure.field[0];
        let row = figure.field[1];
        
        let col_ = col;
        let row_ = row;
        
        let ok = false;
        
        while(true){
            
            col_ = String.fromCharCode(col_.charCodeAt(0)+1);
            row_ = parseInt(row_)+1;
            
            if(boardFieldsObj[col_ + row_]==undefined){
                break;
            }
            if(boardFieldsObj[col_ + row_].figure != null && boardFieldsObj[col_ + row_].figure.color == figure.color){
                break;
            }
            if(boardFieldsObj[col_ + row_].figure != null && boardFieldsObj[col_ + row_].figure.color != figure.color){
                
                if(field.coord == col_ + row_){
                    killFigure(boardFieldsObj[col_ + row_].figure)
                    ok = true;
                    break;
                }
                else{
                    break;
                }
                
            }
            
            if(field.coord == col_ + row_){
                ok = true;
                break;
            }
            
        }
        
        col_ = col;
        row_ = row;
        while(ok==false){
            
            col_ = String.fromCharCode(col_.charCodeAt(0)-1);
            row_ = parseInt(row_)+1;
            
            if(boardFieldsObj[col_ + row_]==undefined){
                break;
            }
            if(boardFieldsObj[col_ + row_].figure != null && boardFieldsObj[col_ + row_].figure.color == figure.color){
                break;
            }
            if(boardFieldsObj[col_ + row_].figure != null && boardFieldsObj[col_ + row_].figure.color != figure.color){
                
                if(field.coord == col_ + row_){
                    killFigure(boardFieldsObj[col_ + row_].figure);
                    ok = true;
                    break;
                }
                else{
                    break;
                }
                
            }
            
            if(field.coord == col_ + row_){
                ok = true;
                break;
            }
            
        }
        
        col_ = col;
        row_ = row;
        while(ok==false){
            
            col_ = String.fromCharCode(col_.charCodeAt(0)+1);
            row_ = parseInt(row_)-1;
            
            if(boardFieldsObj[col_ + row_]==undefined){
                break;
            }
            if(boardFieldsObj[col_ + row_].figure != null && boardFieldsObj[col_ + row_].figure.color == figure.color){
                break;
            }
            if(boardFieldsObj[col_ + row_].figure != null && boardFieldsObj[col_ + row_].figure.color != figure.color){
                
                if(field.coord == col_ + row_){
                    killFigure(boardFieldsObj[col_ + row_].figure);
                    ok = true;
                    break;
                }
                else{
                    break;
                }
                
            }
            
            if(field.coord == col_ + row_){
                ok = true;
                break;
            }
            
        }
        
        col_ = col;
        row_ = row;
        while(ok==false){
            
            col_ = String.fromCharCode(col_.charCodeAt(0)-1);
            row_ = parseInt(row_)-1;
            
            if(boardFieldsObj[col_ + row_]==undefined){
                break;
            }
            if(boardFieldsObj[col_ + row_].figure != null && boardFieldsObj[col_ + row_].figure.color == figure.color){
                break;
            }
            if(boardFieldsObj[col_ + row_].figure != null && boardFieldsObj[col_ + row_].figure.color != figure.color){
                
                if(field.coord == col_ + row_){
                    killFigure(boardFieldsObj[col_ + row_].figure);
                    ok = true;
                    break;
                }
                else{
                    break;
                }
                
            }
            
            if(field.coord == col_ + row_){
                ok = true;
                break;
            }
            
        }
        
        return ok;
    }
    
    if(figure instanceof Knight){
        
        let col = figure.field[0];
        let row = figure.field[1];
        
        let col_ = col;
        let row_ = row;
        
        row_= parseInt(row_) + 2;
        col_ = String.fromCharCode(col_.charCodeAt(0)-1);
        
        if(col_+row_ == field.coord){
            
            if(field.figure==null){
                return true;
            }
            if(field.figure!=null && field.figure.color != figure.color){
                
                killFigure(field.figure);
                return true;
            }
        }
        
        col_ = col;
        row_ = row;
        
        row_= parseInt(row_) + 2;
        col_ = String.fromCharCode(col_.charCodeAt(0)+1);
        
        if(col_+row_ == field.coord){
            
            if(field.figure==null){
                return true;
            }
            if(field.figure!=null && field.figure.color != figure.color){
                
                killFigure(field.figure);
                return true;
            }
        }
        
        col_ = col;
        row_ = row;
        
        row_= parseInt(row_) - 2;
        col_ = String.fromCharCode(col_.charCodeAt(0)+1);
        
        if(col_+row_ == field.coord){
            
            if(field.figure==null){
                return true;
            }
            if(field.figure!=null && field.figure.color != figure.color){
                
                killFigure(field.figure);
                return true;
            }
        }
        
        col_ = col;
        row_ = row;
        
        row_= parseInt(row_) - 2;
        col_ = String.fromCharCode(col_.charCodeAt(0)-1);
        
        if(col_+row_ == field.coord){
            
            if(field.figure==null){
                return true;
            }
            if(field.figure!=null && field.figure.color != figure.color){
                
                killFigure(field.figure);
                return true;
            }
        }
        
        col_ = col;
        row_ = row;
        
        row_= parseInt(row_) + 1;
        col_ = String.fromCharCode(col_.charCodeAt(0)-2);
        
        if(col_+row_ == field.coord){
            
            if(field.figure==null){
                return true;
            }
            if(field.figure!=null && field.figure.color != figure.color){
                
                killFigure(field.figure);
                return true;
            }
        }
        
        col_ = col;
        row_ = row;
        
        row_= parseInt(row_) - 1;
        col_ = String.fromCharCode(col_.charCodeAt(0)-2);
        
        if(col_+row_ == field.coord){
            
            if(field.figure==null){
                return true;
            }
            if(field.figure!=null && field.figure.color != figure.color){
                
                killFigure(field.figure);
                return true;
            }
        }
        
        
        col_ = col;
        row_ = row;
        
        row_= parseInt(row_) - 1;
        col_ = String.fromCharCode(col_.charCodeAt(0)+2);
        
        if(col_+row_ == field.coord){
            
            if(field.figure==null){
                return true;
            }
            if(field.figure!=null && field.figure.color != figure.color){
                
                killFigure(field.figure);
                return true;
            }
        }
        
        col_ = col;
        row_ = row;
        
        row_= parseInt(row_) + 1;
        col_ = String.fromCharCode(col_.charCodeAt(0)+2);
        
        if(col_+row_ == field.coord){
            
            if(field.figure==null){
                return true;
            }
            if(field.figure!=null && field.figure.color != figure.color){
                
                killFigure(field.figure);
                return true;
            }
        }
        
    }
    
}

function transitionFigure(figure, newfield){
    
    if(boardFieldsObj[newfield]){
    
        figure.posx = boardFieldsObj[newfield].xpos;
        figure.posy = boardFieldsObj[newfield].ypos;
        
        if(figure.field != null){
            boardFieldsObj[figure.field].figure = null;
        }
        
        figure.field = newfield;
        boardFieldsObj[newfield].figure = figure;
        
        console.log(figure);
    }
    
}

function Pawn(color, field){
    
    this.layerNode = lookupSVG(SVGNode,"g","id", "pawn");
    this.ptcenter = resolvecenter(this);
    
    this.posx = 100;
    this.posy = 100;
    
    this.color = color;
    
    transitionFigure(this, field);
    
    if(field[1] == '2'){
        this.dir = "T";
    }
    else{
        this.dir = "D";
    }
    
    this.draw = function(){
        
        drawElement(this);
        
    }
    
}

function Rock(color, field){
    
    this.layerNode = lookupSVG(SVGNode,"g","id","rock");
    this.ptcenter = resolvecenter(this);
    
    this.posx = 0;
    this.posy = 0;
    
    this.color = color;
    
    transitionFigure(this, field);
    
    this.draw = function(){
    
        drawElement(this);
        
    }
    
}

function Knight(color, field){
    
    this.layerNode = lookupSVG(SVGNode, "g", "id", "knight");
    this.ptcenter = resolvecenter(this);
    
    this.posx = 0;
    this.posy = 0;
    
    this.color = color;
    
    transitionFigure(this, field);
    
    this.draw = function(){
        
        drawElement(this);
        
    }
    
}

function Bioshop(color, field){

    this.layerNode = lookupSVG(SVGNode, "g", "id", "bioshop");
    this.ptcenter = resolvecenter(this);
    
    this.posx = 0;
    this.posy = 0;
    
    this.color = color;
    
    transitionFigure(this, field);
    
    this.draw = function(){
        drawElement(this);
    }
    
}

function King(color, field){
    
    this.layerNode = lookupSVG(SVGNode, "g", "id", "king");
    this.ptcenter = resolvecenter(this);
    
    this.posx = 0;
    this.posy = 0;
    
    this.color = color;
    
    transitionFigure(this, field);
    
    this.draw = function(){
        drawElement(this);
    }
    
}

function Queen(color, field){
    
    this.layerNode = lookupSVG(SVGNode, "g", "id", "queen");
    this.ptcenter = resolvecenter(this);
    
    this.posx = 0;
    this.posy = 0;
    
    this.color = color;
    
    transitionFigure(this, field);
    
    this.draw = function(){
        drawElement(this);
    }

}

let pawn1, pawn2, pawn3, pawn4, pawn5, pawn6, pawn7, pawn8;
let rock1, rock2;
let knight1, knight2;
let bioshop1, bioshop2;
let king1;
let queen1;

let Bpawn1, Bpawn2, Bpawn3, Bpawn4, Bpawn5, Bpawn6, Bpawn7, Bpawn8;
let Brock1, Brock2;
let Bknight1, Bknight2;
let Bbioshop1, Bbioshop2;
let Bking1;
let Bqueen1;

let figures = [];
let boardFields = [];

function BoardField(xpos, ypos){
    
    this.xpos = xpos;
    this.ypos = ypos;
    
    this.figure = null;
    
}

function drawBoard(){
    
    let squaresize = 66;
    
    ctx.save();
    
    let isgreenfield = true;;
    
    for(let i=0;i<8;i++){
        
        isgreenfield = !isgreenfield;
        
        for(let j=0;j<8;j++){
            
            if(isgreenfield==false){
                ctx.fillStyle = "white";
            }
            else{
                ctx.fillStyle = "green"
            }
            
            isgreenfield = !isgreenfield;
            
            ctx.fillRect(j*squaresize,i*squaresize,squaresize,squaresize);
            
        }
        
    }
    
    /*
    
    Rysuje okręgi na polach szachownicy
    
    for(let i=0;i<boardFields.length;i++){
        
        ctx.beginPath();
        ctx.arc(boardFields[i].xpos, boardFields[i].ypos, 10,  0, 2*Math.PI, true);
        ctx.stroke();
        
    }
    */
    
    ctx.restore();

}


function genBoard(){

    const canvas = document.querySelector("#canvas");
    ctx = canvas.getContext("2d");
    
    let ptfieldcenterX = 33;
    let ptfieldcenterY = 33;
    
    for(let i=0;i<8;i++){
    
        for(let j=0;j<8;j++){
            
            let field = new BoardField(ptfieldcenterX + j*66, ptfieldcenterY +  i*66);
            boardFields.push(field);
            
        }
        
    }
    
    let row = 8;
    let column = 'A';
    
    for(let i=0;i<8;i++){
        
        column = 'A';
        
        for(let j=0;j<8;j++){
        
            boardFieldsObj[column+row] = boardFields[i*8 + j];
            boardFields[i*8 + j].coord = column+row;
            
            column = String.fromCharCode(column.charCodeAt(0)+1);
            
        }
        row--;
    }
    
    fetch("/rysunek.svg")
    .then((response)=>{
        
        return response.text();
    })
    .then((content)=>{
        
        SVGNode = parseXML(content);
        
    })
    .then(()=>{
        
        pawn1 = new Pawn("W", "A2");
        pawn2 = new Pawn("W", "B2");
        pawn3 = new Pawn("W", "C2");
        pawn4 = new Pawn("W", "D2");
        pawn5 = new Pawn("W", "E2");
        pawn6 = new Pawn("W", "F2");
        pawn7 = new Pawn("W", "G2");
        pawn8 = new Pawn("W", "H2");
        
        rock1 = new Rock("W", "A1");
        rock2 = new Rock("W", "H1");
        knight1 = new Knight("W", "B1");
        knight2 = new Knight("W", "G1");
        
        bioshop1 = new Bioshop("W", "C1");
        bioshop2 = new Bioshop("W", "F1");
        
        king1 = new King("W", "E1");
        queen1 = new Queen("W", "D1");
        
        Bpawn1 = new Pawn("B", "A7");
        Bpawn2 = new Pawn("B", "B7");
        Bpawn3 = new Pawn("B", "C7");
        Bpawn4 = new Pawn("B", "D7");
        Bpawn5 = new Pawn("B", "E7");
        Bpawn6 = new Pawn("B", "F7");
        Bpawn7 = new Pawn("B", "G7");
        Bpawn8 = new Pawn("B", "H7");
        
        Brock1 = new Rock("B", "A8");
        Brock2 = new Rock("B", "H8");
        Bknight1 = new Knight("B", "B8");
        Bknight2 = new Knight("B", "G8");
        
        Bbioshop1 = new Bioshop("B", "C8");
        Bbioshop2 = new Bioshop("B", "F8");
        
        Bking1 = new King("B", "E8");
        Bqueen1 = new Queen("B", "D8");
        
        figures.push(pawn1);
        figures.push(pawn2);
        figures.push(pawn3);
        figures.push(pawn4);
        figures.push(pawn5);
        figures.push(pawn6);
        figures.push(pawn7);
        figures.push(pawn8);
        
        figures.push(rock1);
        figures.push(rock2);
        figures.push(knight1);
        figures.push(knight2);
        
        figures.push(bioshop1);
        figures.push(bioshop2);
        
        figures.push(king1);
        figures.push(queen1);
        
        
        figures.push(Bpawn1);
        figures.push(Bpawn2);
        figures.push(Bpawn3);
        figures.push(Bpawn4);
        figures.push(Bpawn5);
        figures.push(Bpawn6);
        figures.push(Bpawn7);
        figures.push(Bpawn8);
        
        figures.push(Brock1);
        figures.push(Brock2);
        figures.push(Bknight1);
        figures.push(Bknight2);
        
        figures.push(Bbioshop1);
        figures.push(Bbioshop2);
        
        figures.push(Bking1);
        figures.push(Bqueen1);
        redraw();
    })
    
}

let figureFloating = null;
let isfloating = false;
let vecfloat = {
    x: 0,
    y: 0
}

function redraw(){
    
    ctx.clearRect(0,0,400,400);
    
    drawBoard();
    
    for(let i=0;i<figures.length;i++){
        
        drawElement(figures[i]);
        
    }

}

window.onload = function(){
    
    document.addEventListener("mousemove", (ev)=>{
    
        var rect = ev.target.getBoundingClientRect();
        var x_ = ev.clientX - rect.left;
        var y_ = ev.clientY - rect.top; 
        
        if(isfloating){
            
            ctx.clearRect(0,0,400,400);
            
            drawBoard();
            
            for(let i=0;i<figures.length;i++){
                
                if(figures[i] != figureFloating){
                    drawElement(figures[i]);
                }
                else{
                 
                    drawElement(figures[i], {
                        x: x_ - vecfloat.x,
                        y: y_ - vecfloat.y
                    });
                    
                    
                    
                }
                
            }
            
        }
        
    })    ;
    
    document.addEventListener("mousedown", (ev)=>{
        
        var rect = ev.target.getBoundingClientRect();
        var x_ = ev.clientX - rect.left;
        var y_ = ev.clientY - rect.top; 
        
        let figureSelected = null;
        let mindist = 0;
        
        for(let i=0;i<figures.length;i++){
        
            let dist = (x_ - figures[i].posx) * (x_ - figures[i].posx) + (y_ - figures[i].posy) * (y_ - figures[i].posy);
            dist = Math.sqrt(dist);
            
            if(figureSelected==null || dist<mindist){
                figureSelected = figures[i];
                mindist = dist;
            }
            
        }
        
        if(figureSelected!=null){
            figureFloating = figureSelected;
            isfloating = true;
            
            vecfloat.x = x_;
            vecfloat.y = y_;
            
        }
        
    })
    
    document.addEventListener("mouseup", (ev)=>{
        
        if(isfloating==true){
        
            var rect = ev.target.getBoundingClientRect();
            var x_ = ev.clientX - rect.left;
            var y_ = ev.clientY - rect.top; 
            
            /*
                Tutaj zaimplementowane jest upuszczanie figury, naszym celem teraz jest aby figura wylądowała w centrum pola na szachownicy
            */
            
            let boardFieldSelected = null;
            let mindist = 0;
            
            for(let i =0;i<boardFields.length;i++){
            
                let a_ = (boardFields[i].xpos - (figureFloating.posx + (x_ - vecfloat.x))) * (boardFields[i].xpos - (figureFloating.posx + (x_ - vecfloat.x)));
                let b_ = (boardFields[i].ypos - (figureFloating.posy + (y_ - vecfloat.y))) * (boardFields[i].ypos - (figureFloating.posy + (y_ - vecfloat.y)));
                
                let dist = Math.sqrt(a_+b_);
                
                if(dist<50 && (boardFieldSelected == null || dist<mindist)){
                
                    boardFieldSelected = boardFields[i];
                    mindist = dist;
                    
                }
                
                
            }
            
            if(boardFieldSelected != null){
                
                let ok = isLegalMove(figureFloating, boardFieldSelected)
                
                console.log(ok);
                
                if(ok==true){
                    let vecx_ = figureFloating.posx + (x_ - vecfloat.x);
                    let vecy_ = figureFloating.posy + (y_ - vecfloat.y);
                    
                    //vecx_ = nowa pozycja figury
                    
                    // wektor od środka pola szachownicy do nowej pozycji wektora
                    
                    figureFloating.posx = vecx_ - (vecx_ - boardFieldSelected.xpos);
                    figureFloating.posy = vecy_ - (vecy_ - boardFieldSelected.ypos);
                    
                    transitionFigure(figureFloating, boardFieldSelected.coord);
                    
                }
                
            }
            
            redraw();
            
            isfloating = false;
            figureFloating = null;
            
        }
        
    })
    
    document.getElementById("header").innerText = "Silnik szachowy";
    
    genBoard();
    
}
