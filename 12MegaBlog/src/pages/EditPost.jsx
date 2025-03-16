import React, {useEffect, useState} from 'react'
import {Ccontainer, PostForm} from '../components'
import appwriteService from "../appwrite/configure";
import { useNavigate,  useParams } from 'react-router-dom';

function EditPost() {
    const [post, setPosts] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) {
                    setPosts(post)
                }
            })
        } else {
            navigate('/')
        }
    }, [slug, navigate])
  return post ? (
    <div className='py-8'>
        <Ccontainer>
            <PostForm post={post} />
        </Ccontainer>
    </div>
  ) : null
}

export default EditPost