
export function build3DSpaceLayer(width: number, height: number, sceneNumber: number): string {
    return `<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="black"/><text x="50%" y="50%" fill="white" font-size="20" text-anchor="middle">Space Scene ${sceneNumber}</text></svg>`;
}

export function build3DMonumentLayer(width: number, height: number, sceneNumber: number): string {
    return `<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="brown"/><text x="50%" y="50%" fill="white" font-size="20" text-anchor="middle">Monument Scene ${sceneNumber}</text></svg>`;
}

export function build3DTechLayer(width: number, height: number, sceneNumber: number): string {
    return `<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="blue"/><text x="50%" y="50%" fill="white" font-size="20" text-anchor="middle">Tech Scene ${sceneNumber}</text></svg>`;
}

export function build3DScienceLayer(width: number, height: number, sceneNumber: number): string {
    return `<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="green"/><text x="50%" y="50%" fill="white" font-size="20" text-anchor="middle">Science Scene ${sceneNumber}</text></svg>`;
}

export function build3DNatureLayer(width: number, height: number, sceneNumber: number): string {
    return `<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="darkgreen"/><text x="50%" y="50%" fill="white" font-size="20" text-anchor="middle">Nature Scene ${sceneNumber}</text></svg>`;
}

export function build3DEconomyLayer(width: number, height: number, sceneNumber: number): string {
    return `<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="gold"/><text x="50%" y="50%" fill="black" font-size="20" text-anchor="middle">Economy Scene ${sceneNumber}</text></svg>`;
}

export function build3DStudioLayer(width: number, height: number, sceneNumber: number): string {
    return `<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="gray"/><text x="50%" y="50%" fill="white" font-size="20" text-anchor="middle">Studio Scene ${sceneNumber}</text></svg>`;
}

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
    const combinedText = (visualPrompt + ' ' + voiceScript).toLowerCase();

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
