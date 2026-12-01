import * as THREE from "three";
import { EDGE_MATERIAL } from "./crystal";
import { glowSprite, glowTexture, type LabelFactory, SOFT_GLOW, TEXT } from "./kit";
import { createBeam, heightAt } from "./terrain";

export type ShardLabel = { name: string; tag: string };

/** Where shard `i` floats: a staggered row in front of the crystal. */
export function shardPosition(i: number): [x: number, y: number, z: number] {
  const x = -46 + i * 11;
  const z = -6 - i * 3;
  return [x, heightAt(x, z) + 9 + (i % 2) * 2, z];
}

/** One clickable shard per project category, each with its own silhouette. */
export function createShards(scene: THREE.Scene, labels: ShardLabel[], factory: LabelFactory) {
  const shapes = [
    new THREE.OctahedronGeometry(2.6, 0),
    new THREE.TorusGeometry(2, 0.6, 8, 6),
    new THREE.BoxGeometry(3.2, 3.2, 3.2),
    new THREE.TetrahedronGeometry(3, 0),
  ];
  const glow = glowTexture(SOFT_GLOW);

  const shards = labels.map((label, i) => {
    const geometry = shapes[i % shapes.length];
    const [x, y, z] = shardPosition(i);
    const group = new THREE.Group();
    group.position.set(x, y, z);
    scene.add(group);

    const material = new THREE.MeshStandardMaterial({
      color: "#1b1426",
      emissive: "#ff8a2a",
      emissiveIntensity: 0.35,
      flatShading: true,
      metalness: 0.6,
      roughness: 0.3,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), EDGE_MATERIAL));
    mesh.userData.category = i;
    group.add(mesh);
    group.add(glowSprite(glow, 16));

    const sprite = factory.create(label.name, 2.6, TEXT, label.tag);
    sprite.position.y = 6;
    group.add(sprite);
    scene.add(createBeam(x, z, y - 3, 0.7, 0.12));

    return { group, mesh, material, phase: i * 1.3, boost: 0 };
  });

  return {
    meshes: shards.map((s) => s.mesh),
    update(t: number, dt: number, hovered: number, focused: number) {
      shards.forEach((s, i) => {
        const want = i === hovered || i === focused ? 1 : 0;
        s.boost += (want - s.boost) * Math.min(1, dt * 6);
        s.mesh.scale.setScalar(1 + s.boost * 0.35);
        s.material.emissiveIntensity = 0.35 + s.boost * 1.1;
        s.mesh.rotation.y = t * (0.5 + s.boost) + s.phase;
        s.mesh.rotation.x = Math.sin(t * 0.4 + s.phase) * 0.3;
        s.group.position.y += Math.sin(t * 1.1 + s.phase) * 0.01;
      });
    },
  };
}
