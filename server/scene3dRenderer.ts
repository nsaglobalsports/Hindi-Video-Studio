import { build3DSpaceLayer, build3DMonumentLayer, build3DTechLayer, build3DScienceLayer, build3DNatureLayer, build3DEconomyLayer, build3DStudioLayer } from './scene3dRenderer.ts';

export function build3DSceneBackgroundSvg({
    width,
    height,
    visualPrompt,
    voiceScript,
    style,
    videoType,
    sceneNumber
}: {
    width: number;
    height: number;
    visualPrompt: string;
    voiceScript: string;
    style: string;
    videoType: string;
    sceneNumber: number
}): string {
    // This is a simplified theme detection.
    // In a real app, use the theme detection logic from scene3dRenderer.ts
    const combinedText = (visualPrompt + ' ' + voiceScript).toLowerCase();

    // Simple theme logic for illustration
    if (combinedText.includes('space') || combinedText.includes('moon') || combinedText.includes('rocket')) {
        return build3DSpaceLayer(width, height, sceneNumber);
    } else if (combinedText.includes('taj mahal') || combinedText.includes('fort') || combinedText.includes('monument')) {
        return build3DMonumentLayer(width, height, sceneNumber);
    } else if (combinedText.includes('tech') || combinedText.includes('ai') || combinedText.includes('computer')) {
        return build3DTechLayer(width, height, sceneNumber);
    } else if (combinedText.includes('science') || combinedText.includes('dna') || combinedText.includes('brain')) {
        return build3DScienceLayer(width, height, sceneNumber);
    } else if (combinedText.includes('nature') || combinedText.includes('river') || combinedText.includes('forest')) {
        return build3DNatureLayer(width, height, sceneNumber);
    } else if (combinedText.includes('economy') || combinedText.includes('bank') || combinedText.includes('money')) {
        return build3DEconomyLayer(width, height, sceneNumber);
    } else {
        return build3DStudioLayer(width, height, sceneNumber);
    }
}
