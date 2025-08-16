basic.showLeds(`
    # . # . #
    # . # . #
    # # # # #
    . . # . #
    . . # . #
    `)
let ID = 0
MFRC522.Init()
serial.writeLine("THis is a demo to work with the RFID LightHouse module.  https://www.microbit.co.il/product/rfid-sensor/")
serial.writeLine("Connection to RFmodule")
serial.writeLine("RFID module | Micro:bit")
serial.writeLine("VCC | 3V")
serial.writeLine("GND | GND")
serial.writeLine("MISO | P14")
serial.writeLine("MOSI | P15")
serial.writeLine("SCK | P13")
serial.writeLine("NSS | P16")
basic.forever(function () {
    ID = MFRC522.getID()
    if (0 != ID) {
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        basic.showNumber(ID)
        serial.writeLine("" + (ID))
    }
})
