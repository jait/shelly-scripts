// Make Shelly Plus RGBW PM white brightness follow RGB brightness

Shelly.addStatusHandler(
    function (status, ud) {
        if (status && status.component === 'rgbw:0') {
  	    // print("status: " + JSON.stringify(status));
          
            const rgbwStatus = Shelly.getComponentStatus('rgbw:0');
            // print("rgbw status: " + JSON.stringify(rgbwStatus));
            // 'dim' = toggled on, 'button' = dimmed up/down from button 
            if (rgbwStatus && (rgbwStatus.source === 'dim' || rgbwStatus.source === 'button') && rgbwStatus.output === true) {
                const wantedWhite = Math.round(rgbwStatus.brightness / 100 * 255);
                // print("wantedWhite: " + wantedWhite);
                // print("white: " + rgbwStatus.white);
                if (wantedWhite !== rgbwStatus.white) {
                    Shelly.call('RGBW.set', { id: 0, white: wantedWhite });
                }
            }
        }
    },
    null
);
