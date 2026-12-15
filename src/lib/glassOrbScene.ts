import * as THREE from 'three'

export interface GlassOrbScene {
  group: THREE.Group
  render: () => void
  dispose: () => void
}

export function createGlassOrbScene(
  container: HTMLDivElement,
  canvas: HTMLCanvasElement,
): GlassOrbScene | null {
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })

  if (!context) {
    return null
  }

  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
  camera.position.z = 5.7

  const geometry = new THREE.SphereGeometry(1.58, 96, 96)
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        vPosition = viewPosition.xyz;
        gl_Position = projectionMatrix * viewPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;

      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDirection = normalize(-vPosition);
        float facing = max(dot(normal, viewDirection), 0.0);
        float fresnel = pow(1.0 - facing, 3.2);

        vec3 warmLight = normalize(vec3(-0.55, 0.68, 0.72));
        vec3 coolLight = normalize(vec3(0.72, -0.22, 0.66));
        float warmReflection = pow(max(dot(reflect(-warmLight, normal), viewDirection), 0.0), 54.0);
        float coolReflection = pow(max(dot(reflect(-coolLight, normal), viewDirection), 0.0), 34.0);
        float broadHighlight = pow(max(dot(normal, warmLight), 0.0), 9.0);
        float glint = pow(max(dot(normal, normalize(vec3(-0.48, 0.62, 0.9))), 0.0), 150.0);

        vec3 glassTint = mix(vec3(0.72, 0.84, 0.88), vec3(1.0, 0.95, 0.86), broadHighlight);
        vec3 color = glassTint * (0.32 + fresnel * 0.52);
        color += vec3(0.94, 0.98, 1.0) * warmReflection * 0.9;
        color += vec3(0.55, 0.83, 0.91) * coolReflection * 0.58;
        color += vec3(1.0, 0.96, 0.84) * broadHighlight * 0.12;
        color += vec3(1.0) * glint * 0.9;

        float alpha = 0.12 + fresnel * 0.43 + warmReflection * 0.55 + coolReflection * 0.25 + glint * 0.48;
        alpha = clamp(alpha, 0.0, 0.94);
        gl_FragColor = vec4(color, alpha);
      }
    `,
  })
  const sphere = new THREE.Mesh(geometry, material)
  const group = new THREE.Group()
  group.add(sphere)
  scene.add(group)

  const render = () => renderer.render(scene, camera)
  const resizeObserver = new ResizeObserver(() => {
    const { width, height } = container.getBoundingClientRect()

    if (!width || !height) {
      return
    }

    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    render()
  })

  resizeObserver.observe(container)

  return {
    group,
    render,
    dispose: () => {
      resizeObserver.disconnect()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
