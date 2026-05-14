import { useEffect, useRef } from 'react';
import * as PIXI from 'pixi.js';

const spriteMap = {
    "Guerreiro": "warrior_sheet.png",
    "Feiticeiro": "sorcerer_sheet.png",
    "Monstro": "monster_sheet.png",
    "Esqueleto": "skeleton_sheet.png"
}

export default function CharacterSprite({ characterData }) {
    const containerRef = useRef(null);
    const spriteRef = useRef(null);

    useEffect(() => {
        const app = new PIXI.Application({
            width: 350,
            height: 130,
            backgroundAlpha: 0,
        });

        containerRef.current.appendChild(app.view);

        const spriteClass = spriteMap[characterData.class] || "warrior_sheet.png";
        const texture = PIXI.Texture.from(`/sprites/${spriteClass}`);
        const frameTexture = new PIXI.Texture(
            texture.baseTexture,
            new PIXI.Rectangle(0, 0, 64, 64)
        );

        const characterSprite = new PIXI.Sprite(frameTexture);
        characterSprite.anchor.set(0.5, 0.5);
        characterSprite.scale.x = -3;
        characterSprite.scale.y = 3;
        characterSprite.x = app.screen.width / 2;
        characterSprite.y = app.screen.height / 2;
        spriteRef.current = characterSprite;
        app.stage.addChild(characterSprite);

        // Animação usando tempo
        let currentFrame = 0;
        let elapsed = 0;
        const frameDelay = 90;

        app.ticker.add((delta) => {
            elapsed += delta * 16.67;
            
            if (elapsed >= frameDelay) {
                elapsed = 0;
                currentFrame++;
                
                if (currentFrame >= 35) {
                    currentFrame = 0;
                }
        
                const x = currentFrame * 64;
                
                if (spriteRef.current && 
                    spriteRef.current.texture && 
                    spriteRef.current.texture.baseTexture.valid) {
                    spriteRef.current.texture.frame = new PIXI.Rectangle(x, 0, 64, 64);
                }
            }
        });

        return () => {
            app.destroy(true, true);
        };
    }, [characterData.class]);

    return <div ref={containerRef}></div>;
}