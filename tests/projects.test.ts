import test from 'node:test'
import assert from 'node:assert/strict'
import { getProject, getProjectStaticParams, projects } from '../src/content/projects.ts'

test('project slugs are unique and every case study has the required evidence sections', () => {
  const slugs = projects.map((project) => project.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const project of projects) {
    assert.ok(project.title)
    assert.ok(project.summary)
    assert.ok(project.problem)
    assert.ok(project.approach)
    assert.ok(project.tradeoffs)
    assert.ok(project.evaluation)
  }
})

test('project lookup and static route generation use the same project records', () => {
  for (const project of projects) {
    assert.equal(getProject(project.slug), project)
  }
  assert.equal(getProject('missing-project'), undefined)
  assert.deepEqual(getProjectStaticParams(), projects.map(({ slug }) => ({ slug })))
})
