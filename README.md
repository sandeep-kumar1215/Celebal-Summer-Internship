# Celebal summer internship

My React work from the summer internship at Celebal Technologies, June to August 2025: one project a week, then a Kanban app as the final project.

## Final project: KanBan App

A task board with drag and drop, due dates, a calendar view, charts, shared workspaces and export to PDF and CSV. Built with Next.js, TypeScript, Tailwind CSS and Firebase.

The original app is by [AjayKhati](https://ajaykhatii.vercel.app), who also runs the [live site](https://csikanbanapp.vercel.app/). This folder holds my version: [code and screenshots](KanBan).

[![KanBan App start page](https://github.com/user-attachments/assets/73eb55a7-f1e5-4c9b-8d0f-82c16ed5810f)](KanBan)

## Week by week

| Folder | Project | Made with |
|---|---|---|
| [`Week1`](Week1) | A sign-up form with its own validation, without a form library | React, React Router, Tailwind CSS |
| [`week2`](week2) | A to-do list with sorting and filters that remembers your tasks | React, localStorage |
| [`week3`](week3) | An admin dashboard with charts, tables, a calendar and a Kanban board | React, Syncfusion, Tailwind CSS |
| [`Week5`](Week5) | A music app with search, genres and a player | React, Redux Toolkit, Tailwind CSS |
| [`Week6/foodExpress`](Week6/foodExpress) | A food ordering front end with menus and a cart | React, Redux Toolkit |

## Run a project

You need Node.js 18 or newer. Go into the folder, for example `week2`, then:

```bash
npm install
npm run dev
```

`week3` starts with `npm start` instead. `KanBan` needs your own Firebase keys, and `Week5` needs a RapidAPI key: copy `.env.example` to `.env` and put your key there.
