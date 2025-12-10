import fetch from 'node-fetch'

export const isReachableUrl = async(url) =>{
    try{
        const controller = new AbortController();
        const timeout = setTimeout(()=> controller.abort(), 4000);

        const res = await fetch(url, {
            method: 'HEAD',
            redirect: 'follow',
            signal: controller.signal,
        });

        clearTimeout(timeout);

        return res.ok;
    }
    catch(e){
        return false;
    }

}